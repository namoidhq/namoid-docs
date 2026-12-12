import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

function page(id: string, label: string) {
  return {type: 'doc' as const, id, label};
}

const sidebars: SidebarsConfig = {
  docsSidebar: [
    'introduction',
    {type: 'category', label: 'Get started', collapsed: false, items: [
      'getting-started', 'get-started/choose-integration',
      page('quickstarts/nextjs', 'Next.js'), page('quickstarts/react', 'React'),
      page('quickstarts/javascript', 'JavaScript'), page('quickstarts/oidc', 'Standard OIDC'),
    ]},
    {type: 'category', label: 'Build authentication', items: [
      'guides/login-and-signup', page('guides/hosted-login', 'Hosted authentication'),
      page('guides/login-delivery-modes', 'Redirect, popup and modal'),
      page('console/branding-and-email', 'Branding and email'),
      page('console/custom-domain', 'Custom domains'), 'guides/registration-fields',
      page('authentication/access-policy', 'Registration access and waitlists'),
    ]},
    {type: 'category', label: 'Authentication methods', items: [
      page('authentication/overview', 'Available methods and providers'),
      'guides/passwordless', 'guides/social-login', 'guides/passwords-and-passkeys',
      page('authentication/security-policy', 'MFA and security policies'),
    ]},
    {type: 'category', label: 'Users and sessions', items: [
      page('console/users-and-sessions', 'Manage users'), 'guides/account-management',
      page('authentication/sessions-and-logout', 'Application sessions'), 'guides/account-recovery',
    ]},
    {type: 'category', label: 'Application integration', items: [
      page('authentication/callback-and-token-validation', 'Callback and token validation'),
      'guides/protect-routes', 'guides/application-data', page('guides/webhooks', 'Webhooks'),
      {type: 'category', label: 'Analytics', items: [
        'console/identity-analytics', 'analytics/identity-analytics', 'analytics/third-party-analytics',
      ]},
    ]},
    {type: 'category', label: 'Console and configuration', items: [
      page('concepts/resource-model', 'Resource model'),
      {type: 'category', label: 'Projects and applications', items: [
        'console/first-project', 'console/applications',
      ]},
      'concepts/test-and-live', 'console/audit-log',
    ]},
    {type: 'category', label: 'Testing and production', items: [
      'guides/test-users', 'guides/production-checklist',
      {type: 'category', label: 'Troubleshooting', items: [
        'troubleshooting/sign-in', 'troubleshooting/analytics',
      ]},
    ]},
    {type: 'category', label: 'Reference', items: [
      {type: 'category', label: 'SDK reference', items: [
        'sdks/nextjs', 'sdks/react', 'sdks/javascript',
      ]},
      'api/auth', page('authentication/methods-and-providers', 'Method and provider settings'),
      'reference/oauth-errors', page('security/browser-and-csp', 'Browser security'),
      'reference/feature-availability',
    ]},
    {type: 'category', label: 'Additional products', items: [
      page('organizations/overview', 'Organizations'),
      {type: 'category', label: 'Agent Auth', items: ['agent-auth/overview', 'agent-auth/operations']},
      page('billing/customer-billing', 'Customer billing'),
    ]},
  ],
};

export default sidebars;
