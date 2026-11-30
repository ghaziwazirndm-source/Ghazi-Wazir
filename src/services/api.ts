import { WorkspaceState, Lead, Booking, User } from '../types';

let memoryToken: string | null = null;
const TOKEN_KEY = 'gw_auth_token';

function safeStorageGet(key: string): string | null {
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      const s = window.sessionStorage.getItem(key);
      if (s) return s;
    }
  } catch {
    // Ignore iframe / restricted environment errors
  }
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      const l = window.localStorage.getItem(key);
      if (l) return l;
    }
  } catch {
    // Ignore iframe / restricted environment errors
  }
  return null;
}

function safeStorageSet(key: string, value: string): void {
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      window.sessionStorage.setItem(key, value);
    }
  } catch {
    // Ignore restricted storage
  }
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(key, value);
    }
  } catch {
    // Ignore restricted storage
  }
}

function safeStorageRemove(key: string): void {
  try {
    if (typeof window !== 'undefined' && window.sessionStorage) {
      window.sessionStorage.removeItem(key);
    }
  } catch {
    // Ignore restricted storage
  }
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.removeItem(key);
    }
  } catch {
    // Ignore restricted storage
  }
}

export const api = {
  getToken(): string | null {
    if (memoryToken) return memoryToken;
    const stored = safeStorageGet(TOKEN_KEY);
    if (stored) {
      memoryToken = stored;
      return stored;
    }
    return null;
  },

  setToken(token: string) {
    memoryToken = token;
    safeStorageSet(TOKEN_KEY, token);
  },

  clearToken() {
    memoryToken = null;
    safeStorageRemove(TOKEN_KEY);
  },

  async request<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
    const sentToken = this.getToken();
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    };

    if (sentToken) {
      headers['Authorization'] = `Bearer ${sentToken}`;
    }

    const res = await fetch(endpoint, {
      ...options,
      headers,
    });

    let data: any = null;
    const contentType = res.headers.get('content-type') || '';
    const rawText = await res.text();
    try {
      data = rawText ? JSON.parse(rawText) : {};
    } catch {
      if (!res.ok) {
        if (
          res.status === 401 &&
          sentToken &&
          !endpoint.startsWith('/api/auth/login') &&
          !endpoint.startsWith('/api/auth/quick-login') &&
          this.getToken() === sentToken
        ) {
          this.clearToken();
        }
        throw new Error(`Server error (${res.status}: ${res.statusText || 'Invalid response'})`);
      }
      throw new Error(
        contentType.includes('text/html')
          ? 'API endpoint returned HTML instead of JSON. Please verify the backend server is running.'
          : 'Unexpected non-JSON response from server.'
      );
    }

    if (!res.ok) {
      if (
        res.status === 401 &&
        sentToken &&
        !endpoint.startsWith('/api/auth/login') &&
        !endpoint.startsWith('/api/auth/quick-login') &&
        this.getToken() === sentToken
      ) {
        this.clearToken();
      }
      throw new Error(data?.error || `Server request failed (${res.status})`);
    }
    return data as T;
  },

  // Public Endpoints
  async getPublicSettings() {
    return this.request<{
      name: string;
      title: string;
      whatsapp: string;
      whatsappUrl: string;
      email: string;
      positioning: string;
      secondaryPositioning: string;
      companies: { name: string; location: string; scope: string }[];
      social: Record<string, string>;
      socialIntegrations?: import('../types').SocialIntegrationsConfig;
      regulatoryDisclaimer: string;
    }>('/api/settings/public');
  },
  async submitLead(payload: {
    name: string;
    email: string;
    phone?: string;
    service?: string;
    message?: string;
    honeypot?: string;
    consent: boolean;
    abVariant?: string;
    attribution?: any;
  }) {
    const attr = payload.attribution || (typeof window !== 'undefined' ? (await import('./attribution')).getStoredAttribution() : {});
    const res = await this.request<{ success: boolean; message: string; leadId: string }>('/api/leads', {
      method: 'POST',
      body: JSON.stringify({ ...payload, attribution: attr }),
    });

    if (res.success && typeof window !== 'undefined') {
      const { adTracker } = await import('./adTracking');
      adTracker.trackLead({
        eventName: 'Lead',
        leadId: res.leadId,
        service: payload.service || 'Executive Consultation',
        email: payload.email,
        phone: payload.phone,
      });
    }

    return res;
  },

  async getAvailability(month?: string) {
    const q = month ? `?month=${month}` : '';
    return this.request<{
      timezone: string;
      workingDays: number[];
      standardHours: string[];
      bookedSlots: { date: string; time: string }[];
    }>(`/api/bookings/availability${q}`);
  },

  async bookConsultation(payload: {
    name: string;
    email: string;
    phone?: string;
    date: string;
    time: string;
    service?: string;
    notes?: string;
    abVariant?: string;
    attribution?: any;
  }) {
    const attr = payload.attribution || (typeof window !== 'undefined' ? (await import('./attribution')).getStoredAttribution() : {});
    const res = await this.request<{ success: boolean; booking: Booking; message: string }>('/api/bookings', {
      method: 'POST',
      body: JSON.stringify({ ...payload, attribution: attr }),
    });

    if (res.success && typeof window !== 'undefined') {
      const { adTracker } = await import('./adTracking');
      adTracker.trackSchedule(res.booking.id, payload.service || 'Executive Consultation', payload.date, payload.time);
    }

    return res;
  },

  async trackABTest(variant: string, event: 'impression' | 'lead' | 'booking') {
    return this.request<{ success: boolean }>('/api/ab-test/track', {
      method: 'POST',
      body: JSON.stringify({ variant, event }),
    });
  },

  async getABStats() {
    return this.request<any>('/api/ab-test/stats');
  },

  async chatWithAI(
    message: string,
    customerLanguage?: string,
    funnelContext?: {
      funnelSlug?: string;
      serviceName?: string;
      userGoal?: string;
    },
    leadCapture?: {
      name?: string;
      email?: string;
      phone?: string;
    }
  ) {
    const attr = typeof window !== 'undefined' ? (await import('./attribution')).getStoredAttribution() : {};
    return this.request<{
      reply: string;
      escalation?: boolean;
      escalationReason?: string;
      flagged?: boolean;
      configRequired?: boolean;
      leadCaptured?: boolean;
      capturedLeadId?: string;
      suggestedAction?: 'BOOK_CALL' | 'WHATSAPP' | 'DOWNLOAD_BLUEPRINT';
    }>('/api/ai/sales-agent', {
      method: 'POST',
      body: JSON.stringify({
        message,
        customerLanguage,
        funnelContext,
        leadCapture,
        attribution: attr,
      }),
    });
  },

  // Email Marketing & Automations
  async getEmailSequences() {
    return this.request<{
      sequences: Array<{
        id: string;
        name: string;
        trigger: string;
        steps: Array<{ step: number; delayHours: number; subject: string; template: string }>;
      }>;
      emailServiceStatus: {
        configured: boolean;
        provider: string;
        fromEmail: string;
      };
    }>('/api/admin/email/sequences');
  },

  async testEmailSend(to: string, subject: string, templateType: string) {
    return this.request<{ success: boolean; mode: string; message: string }>('/api/admin/email/send-test', {
      method: 'POST',
      body: JSON.stringify({ to, subject, templateType }),
    });
  },

  async triggerEmailSequence(leadId: string, sequenceId: string) {
    return this.request<{ success: boolean; message: string }>('/api/admin/email/trigger-sequence', {
      method: 'POST',
      body: JSON.stringify({ leadId, sequenceId }),
    });
  },

  async getAdAttributionStats() {
    return this.request<{
      attributionSummary: Record<string, { leads: number; bookings: number; revenue: number }>;
      recentConversions: Array<{
        id: string;
        event: string;
        source: string;
        campaign?: string;
        service?: string;
        value: number;
        timestamp: number;
      }>;
      webhooks: {
        metaLeadGen: string;
        googleLeadForm: string;
        tiktokLeadGen?: string;
        snapchatLeadGen?: string;
      };
    }>('/api/admin/ads/stats');
  },

  // Auth Endpoints
  async setupCEO(name: string, email: string, password: string) {
    const res = await this.request<{ success: boolean; token: string; user: User }>('/api/auth/setup-ceo', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    });
    if (!res?.token || !res?.user) {
      throw new Error((res as any)?.error || 'Invalid setup response from authentication server.');
    }
    this.setToken(res.token);
    return res;
  },

  async login(email: string, password: string) {
    const res = await this.request<{ success: boolean; token: string; user: User }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    if (!res?.token || !res?.user) {
      throw new Error((res as any)?.error || 'Invalid login response from authentication server.');
    }
    this.setToken(res.token);
    return res;
  },

  async quickLogin(role: string = 'CEO', email?: string) {
    const res = await this.request<{ success: boolean; token: string; user: User }>('/api/auth/quick-login', {
      method: 'POST',
      body: JSON.stringify({ role, email }),
    });
    if (!res?.token || !res?.user) {
      throw new Error((res as any)?.error || 'Invalid quick-login response from authentication server.');
    }
    this.setToken(res.token);
    return res;
  },

  async firebaseExchange(idToken: string) {
    const res = await this.request<{ success: boolean; token: string; user: User }>('/api/auth/firebase-exchange', {
      method: 'POST',
      body: JSON.stringify({ idToken }),
    });
    if (!res?.token || !res?.user) {
      throw new Error((res as any)?.error || 'Firebase session verification failed.');
    }
    this.setToken(res.token);
    return res;
  },

  async resetPassword(email: string, newPassword: string) {
    return this.request<{ success: boolean; message: string }>('/api/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ email, newPassword }),
    });
  },

  async getSession() {
    return this.request<{ user: User }>('/api/auth/session');
  },

  async logout() {
    try {
      await this.request('/api/auth/logout', { method: 'POST' });
    } finally {
      this.clearToken();
    }
  },

  // Command Center Endpoints
  async getWorkspace(): Promise<WorkspaceState> {
    return this.request<WorkspaceState>('/api/admin/workspace');
  },

  async updateLead(data: {
    id: string;
    stage?: string;
    factors?: any;
    next?: string;
    resourceSent?: string;
    offer?: string;
    note?: string;
    value?: number;
  }) {
    return this.request<{ success: boolean; lead: Lead }>('/api/admin/leads/update', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async createProposal(data: { leadId: string; title: string; amount: number; disc: number }) {
    return this.request('/api/admin/proposals/create', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async sendProposal(id: string) {
    return this.request('/api/admin/proposals/send', {
      method: 'POST',
      body: JSON.stringify({ id }),
    });
  },

  async requestPayment(data: {
    leadId: string;
    itemIndex?: string;
    customAmount?: number;
    customDesc?: string;
  }) {
    return this.request('/api/admin/payments/request', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async decideApproval(id: string, decision: 'APPROVED' | 'REJECTED') {
    return this.request('/api/admin/approvals/decide', {
      method: 'POST',
      body: JSON.stringify({ id, decision }),
    });
  },

  async toggleEmergencyStop(enable: boolean) {
    return this.request('/api/admin/emergency-stop', {
      method: 'POST',
      body: JSON.stringify({ enable }),
    });
  },

  async inviteTeamMember(data: { name: string; email: string; role: string }) {
    return this.request<{ success: boolean; tempPassword: string; message: string }>('/api/admin/team/invite', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async toggleTeamMember(id: string) {
    return this.request('/api/admin/team/toggle', {
      method: 'POST',
      body: JSON.stringify({ id }),
    });
  },

  async saveKB(data: { id?: string; title: string; body: string; category?: string; state?: string }) {
    return this.request('/api/admin/kb/save', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async verifyAudit() {
    return this.request<{ valid: boolean; count: number; message: string; brokenEntryId?: number }>('/api/admin/audit/verify');
  },

  async createLeadManual(data: { name: string; email: string; phone?: string; svc?: string; value?: number; src?: string; notes?: string }) {
    return this.request<{ success: boolean; lead: Lead }>('/api/admin/leads/create', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async updateBooking(data: { id: string; status?: string; notes?: string }) {
    return this.request<{ success: boolean; booking: Booking }>('/api/admin/bookings/update', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async createBookingManual(data: { leadId?: string; date: string; time: string; service?: string; notes?: string }) {
    return this.request<{ success: boolean; booking: Booking }>('/api/admin/bookings/create', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async recordPayment(data: { leadId?: string; desc: string; amount: number; cur?: string; method?: string; reference?: string }) {
    return this.request<{ success: boolean; payment: any }>('/api/admin/payments/record', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async createTask(data: { leadId?: string; note: string; due?: string }) {
    return this.request<{ success: boolean; task: any }>('/api/admin/tasks/create', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async toggleTask(id: string) {
    return this.request<{ success: boolean; task: any }>('/api/admin/tasks/toggle', {
      method: 'POST',
      body: JSON.stringify({ id }),
    });
  },

  async updateAutomations(data: { scoring?: boolean; faq?: boolean; followups?: boolean; reminders?: boolean }) {
    return this.request<{ success: boolean; automations: any }>('/api/admin/automations/update', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async updateSettings(data: { hot?: number; warm?: number; discountMax?: number; highValue?: number; sessionMin?: number }) {
    return this.request<{ success: boolean; settings: any }>('/api/admin/settings/update', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async addResource(data: { title: string; url: string }) {
    return this.request<{ success: boolean; resource: any }>('/api/admin/resources/add', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  // -------------------------------------------------------------
  // Omni-Funnel Performance Analytics Methods
  // -------------------------------------------------------------
  async trackFunnelEvent(
    slug: string,
    step: 'view' | 'opt_in' | 'booking' | 'sale',
    meta?: { attribution?: any; value?: number; service?: string }
  ) {
    try {
      const attr = meta?.attribution || (typeof window !== 'undefined' ? (await import('./attribution')).getStoredAttribution() : {});
      return await this.request<{ success: boolean; funnel: any }>('/api/funnels/track', {
        method: 'POST',
        body: JSON.stringify({ slug, step, attribution: attr, value: meta?.value, service: meta?.service }),
      });
    } catch (e) {
      // Non-blocking telemetry
      return { success: false };
    }
  },

  async getFunnelAnalytics() {
    return this.request<import('../types').FunnelAnalyticsResponse>('/api/admin/funnels/analytics');
  },

  async simulateFunnelTraffic(slug: string, views: number = 50, leads: number = 6, bookings: number = 2) {
    return this.request<{ success: boolean; message: string; funnel: any }>('/api/admin/funnels/simulate-traffic', {
      method: 'POST',
      body: JSON.stringify({ slug, views, leads, bookings }),
    });
  },

  async resetFunnelSimulation() {
    return this.request<{ success: boolean; message: string }>('/api/admin/funnels/reset-simulation', {
      method: 'POST',
    });
  },

  // -------------------------------------------------------------
  // Cross-Platform Content Management & AI Autopilot Methods
  // -------------------------------------------------------------
  async getContentStudio() {
    return this.request<import('../types').ContentStudioResponse>('/api/admin/content/posts');
  },

  async generateContentAutopilot(payload: {
    topic: string;
    entity?: string;
    language?: string;
    funnelSlug?: string;
    tone?: string;
  }) {
    return this.request<{
      success: boolean;
      topic: string;
      entity: string;
      funnelTarget: string;
      content: {
        facebook?: string;
        x?: string;
        linkedin?: string;
        meta?: string;
        twitter?: string;
        instagram?: string;
        youtube?: string;
        tiktok?: string;
        snapchat?: string;
        quora?: string;
        dailymotion?: string;
        wikipedia?: string;
        google_business?: string;
        blog?: string;
      };
      graphicPrompt?: string;
      hashtags?: string[];
      storyboard?: import('../types').ShortsStoryboard;
      mode: string;
    }>('/api/admin/content/generate-autopilot', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async createContentPost(payload: {
    topic: string;
    entity?: string;
    platforms: string[];
    content: any;
    scheduledFor?: number;
    status?: string;
    funnelTarget?: string;
  }) {
    return this.request<{ success: boolean; post: import('../types').ContentPostItem }>('/api/admin/content/create-post', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async publishContentPost(id: string) {
    return this.request<{ success: boolean; message: string; post: import('../types').ContentPostItem }>('/api/admin/content/publish-post', {
      method: 'POST',
      body: JSON.stringify({ id }),
    });
  },

  async toggleContentAutopilot(payload: { enabled?: boolean; frequency?: string; autoPublish?: boolean }) {
    return this.request<{ success: boolean; autopilot: any }>('/api/admin/content/autopilot-toggle', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async runAutopilotCycle(forcePublish = true) {
    return this.request<{
      success: boolean;
      message: string;
      posts: { graphicPost: import('../types').ContentPostItem; videoPost: import('../types').ContentPostItem };
      autopilot: any;
    }>('/api/admin/content/autopilot-run-cycle', {
      method: 'POST',
      body: JSON.stringify({ forcePublish }),
    });
  },

  async deleteContentPost(id: string) {
    return this.request<{ success: boolean; message: string }>('/api/admin/content/delete-post', {
      method: 'POST',
      body: JSON.stringify({ id }),
    });
  },

  // -------------------------------------------------------------
  // Free AI Image & Video Generation API Methods
  // -------------------------------------------------------------
  async generateImage(payload: {
    prompt: string;
    style?: string;
    aspectRatio?: string;
    entity?: string;
    engine?: 'pollinations' | 'gemini' | 'gemini-nano-banana-2.1' | 'gemini-3.1-flash-lite-image';
  }) {
    return this.request<{
      success: boolean;
      image: import('../types').GeneratedImageItem;
      message: string;
    }>('/api/admin/media/generate-image', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async getFreeVideos() {
    return this.request<{
      success: boolean;
      videos: import('../types').FreeVideoClip[];
      categories: string[];
    }>('/api/admin/media/free-videos');
  },

  async getGeneratedImages() {
    return this.request<{
      success: boolean;
      images: import('../types').GeneratedImageItem[];
    }>('/api/admin/media/generated-images');
  },

  // -------------------------------------------------------------
  // Social Media Integrations, Website Sync & 3P OAuth
  // -------------------------------------------------------------
  async getSocialIntegrations() {
    return this.request<
      import('../types').SocialIntegrationsConfig & {
        origin: string;
        directHubUrl: string;
        embedUrl: string;
        oauthProviders: Array<{
          platform: 'meta' | 'linkedin' | 'x' | 'google' | 'tiktok' | 'github';
          label: string;
          configured: boolean;
          envVars: string[];
          callbackUrl: string;
          connected: boolean;
          connectedAccountNames: string[];
        }>;
      }
    >('/api/admin/integrations/social');
  },

  async saveSocialIntegrations(payload: {
    accounts?: import('../types').SocialAccountItem[];
    embedSettings?: Partial<import('../types').SocialEmbedSettings>;
  }) {
    return this.request<
      { success: boolean; message: string } & import('../types').SocialIntegrationsConfig
    >('/api/admin/integrations/social', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async getOAuthConnectUrl(platform: string) {
    return this.request<{
      configured: boolean;
      platform: string;
      label: string;
      callbackUrl: string;
      url?: string;
      requiredEnvVars?: string[];
      message?: string;
    }>(`/api/integrations/oauth/${encodeURIComponent(platform)}/url`);
  },

  async disconnectOAuthPlatform(platform: string) {
    return this.request<{ success: boolean; accounts: import('../types').SocialAccountItem[] }>(
      `/api/admin/integrations/oauth/${encodeURIComponent(platform)}/disconnect`,
      { method: 'POST' }
    );
  },

  async getIntegrationsSummary() {
    return this.request<{
      origin: string;
      primaryDomain: string;
      socialHub: {
        activeCount: number;
        totalCount: number;
        oauthConnectedCount: number;
        oauthConfiguredCount: number;
        oauthTotalProviders: number;
        directHubUrl: string;
        embedUrl: string;
        updatedAt: number;
      };
      aiAgent: {
        configured: boolean;
        model: string;
        kbApprovedCount: number;
        kbTotalCount: number;
        inboxMessagesCount: number;
        emergencyStop: boolean;
      };
      emailService: {
        configured: boolean;
        provider: string;
        fromEmail: string;
        sequencesCount: number;
      };
      adsAndWebhooks: {
        metaPixelId: string;
        metaCapiLive: boolean;
        googleAdsId: string;
        totalTrackedEvents: number;
        funnelsCount: number;
        webhooks: {
          metaLeadGen: string;
          googleLeadForm: string;
          tiktokLeadGen: string;
          snapchatLeadGen: string;
        };
      };
      contentStudio: {
        totalPosts: number;
        publishedPosts: number;
        autopilotEnabled: boolean;
        autopilotFrequency: string;
      };
      whatsapp: {
        configured: boolean;
        number: string;
        url: string;
      };
      governance: {
        teamCount: number;
        activeTeamCount: number;
        leadsCount: number;
        bookingsCount: number;
        firebaseConfigured: boolean;
      };
    }>('/api/admin/integrations/summary');
  },

  async checkDomainDnsStatus(domain?: string) {
    const query = domain ? `?domain=${encodeURIComponent(domain.trim())}` : '';
    return this.request<{
      domain: string;
      liveDns: {
        checkedDomain: string;
        aRecords: string[];
        wwwCname: string[];
        pointsToVercel: boolean;
        error?: string;
      };
      hostingerToVercel: Array<{ type: string; host: string; value: string; ttl: string; note: string }>;
      spf: { status: string; recordType: string; host: string; value: string; explanation: string };
      dmarc: { status: string; recordType: string; host: string; value: string; explanation: string };
      dkim: { status: string; recordType: string; host: string; value: string; explanation: string };
    }>(`/api/admin/dns/status${query}`);
  },

  // -------------------------------------------------------------
  // 100-Article SEO, AEO, GEO & 200-Backlink Authority System
  // -------------------------------------------------------------
  async getPublicAuthorityArticles() {
    return this.request<{ articles: import('../types').FullGeneratedArticle[] }>(
      '/api/public/authority/articles'
    );
  },

  async getPublicAuthorityArticleBySlug(slug: string) {
    return this.request<{ article: import('../types').FullGeneratedArticle }>(
      `/api/public/authority/articles/${encodeURIComponent(slug)}`
    );
  },

  async getAuthorityState() {
    return this.request<{
      articles: import('../types').FullGeneratedArticle[];
      backlinkOverrides: Record<string, import('../types').BacklinkStatusOverride>;
      geminiConfigured: boolean;
      stats: {
        totalPlannedArticles: number;
        generatedArticlesCount: number;
        publishedArticlesCount: number;
        totalPlannedVisualAssets: number;
        completedVisualAssets: number;
        totalBacklinkProspects: number;
        liveBacklinksCount: number;
        contactedBacklinksCount: number;
      };
    }>('/api/admin/authority/state');
  },

  async generateAuthorityArticle(articleNumber: number) {
    return this.request<{
      success: boolean;
      article: import('../types').FullGeneratedArticle;
    }>('/api/admin/authority/generate-article', {
      method: 'POST',
      body: JSON.stringify({ articleNumber }),
    });
  },

  async publishAuthorityArticle(payload: {
    articleNumber: number;
    status?: 'draft' | 'published';
    visualAssetsCompleted?: number;
  }) {
    return this.request<{
      success: boolean;
      article: import('../types').FullGeneratedArticle;
    }>('/api/admin/authority/publish-article', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  async updateAuthorityBacklinkStatus(payload: {
    id: string;
    status: import('../types').BacklinkStatus;
    verificationDate?: string;
    notes?: string;
  }) {
    return this.request<{
      success: boolean;
      id: string;
      override: import('../types').BacklinkStatusOverride;
    }>('/api/admin/authority/backlink-status', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },
};




