import React from 'react';
import TextWidget from '@plone/volto/components/manage/Widgets/TextWidget';

export default function ExternalURLWidget(props) {
  if (!props.formData?.external_news) return null;
  return <TextWidget {...props} required onChange={(id, value) => props.onChange(id, value || null)} />;
}
