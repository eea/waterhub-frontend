import React from 'react';
import { Input, TextArea, Form } from 'semantic-ui-react';
import { FormattedMessage } from 'react-intl';
// eslint-disable-next-line import/no-unresolved
import BlocksForm from '@plone/volto-original/components/manage/Blocks/Block/BlocksForm';

export default function NewsBlocksForm(props) {
  const { type, properties, onChangeField, isMainForm = true } = props;

  if (isMainForm && type === 'News Item' && properties.external_news) {
    return (
      <Form as="div">
        <Form.Field required>
          <label htmlFor="external-news-title">
            <FormattedMessage id="Title" defaultMessage="Title" />
          </label>
          <Input id="external-news-title" value={properties.title || ''} onChange={(_, { value }) => onChangeField('title', value)} />
        </Form.Field>
        <Form.Field>
          <label htmlFor="external-news-description">
            <FormattedMessage id="Description" defaultMessage="Description" />
          </label>
          <TextArea id="external-news-description" value={properties.description || ''} onChange={(_, { value }) => onChangeField('description', value)} />
        </Form.Field>
      </Form>
    );
  }

  return <BlocksForm {...props} />;
}
