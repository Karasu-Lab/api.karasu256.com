import { Elysia } from 'elysia';
import { NotFoundError } from '../../../../../../lib/errors';
import { OAuthProviderCatalog } from '../../../../../../lib/oauth-providers';

export const apiAssetsOauthProvidersGet = () =>
  new Elysia().get('/api/v1/assets/oauth/providers/:providersId', ({ params }) => {
    const svg = OAuthProviderCatalog.renderSvg(params.providersId);
    if (!svg) throw new NotFoundError();
    return new Response(svg, {
      headers: {
        'content-type': 'image/svg+xml; charset=utf-8',
        'cache-control': 'public, max-age=86400',
        'access-control-allow-origin': '*',
      },
    });
  });
