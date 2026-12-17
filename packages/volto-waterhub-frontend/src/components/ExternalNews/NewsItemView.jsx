import React from 'react';
import LinkView from '@plone/volto/components/theme/View/LinkView';
import NewsItemView from '@plone/volto/components/theme/View/NewsItemView';

export default function WaterHubNewsItemView(props) {
  const { content } = props;

  if (content.external_news && content.external_url) {
    return <LinkView {...props} content={{ ...content, remoteUrl: content.external_url }} />;
  }

  return <NewsItemView {...props} />;
}
