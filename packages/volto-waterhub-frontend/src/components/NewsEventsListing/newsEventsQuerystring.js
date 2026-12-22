export const FILTERS = [
  { id: 'all', portalType: null },
  { id: 'news', portalType: 'News Item' },
  { id: 'events', portalType: 'Event' },
];

const PORTAL_TYPE_OPERATION = 'plone.app.querystring.operation.selection.any';

export function getNewsEventsQuerystring(querystring = {}, filterId = 'all') {
  const filter = FILTERS.find(({ id }) => id === filterId) || FILTERS[0];

  if (!filter.portalType) return querystring;

  return {
    ...querystring,
    query: [
      ...(querystring.query || []).filter(({ i }) => i !== 'portal_type'),
      {
        i: 'portal_type',
        o: PORTAL_TYPE_OPERATION,
        v: [filter.portalType],
      },
    ],
  };
}
