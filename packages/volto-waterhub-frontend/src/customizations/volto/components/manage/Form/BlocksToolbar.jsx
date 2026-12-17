import React from 'react';
// eslint-disable-next-line import/no-unresolved
import BlocksToolbar from '@plone/volto-original/components/manage/Form/BlocksToolbar';

export default function NewsBlocksToolbar(props) {
  if (props.formData?.external_news) return null;

  return <BlocksToolbar {...props} />;
}
