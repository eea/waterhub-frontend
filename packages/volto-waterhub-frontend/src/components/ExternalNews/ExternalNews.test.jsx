import React from 'react';
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import ExternalURLWidget from './ExternalURLWidget';
import NewsItemView from './NewsItemView';

vi.mock('@plone/volto/components/manage/Widgets/TextWidget', () => ({
  default: ({ required }) => <input aria-label="External URL" required={required} />,
}));
vi.mock('@plone/volto/components/theme/View/LinkView', () => ({
  default: ({ content }) => <a href={content.remoteUrl}>Original article</a>,
}));
vi.mock('@plone/volto/components/theme/View/NewsItemView', () => ({
  default: () => <div>Internal news body</div>,
}));

describe('external news', () => {
  it('only displays the required URL field for external news', () => {
    const { rerender } = render(<ExternalURLWidget formData={{ external_news: false }} />);
    expect(screen.queryByLabelText('External URL')).toBeNull();

    rerender(<ExternalURLWidget formData={{ external_news: true }} />);
    expect(screen.getByLabelText('External URL').required).toBe(true);
  });

  it('uses the normal news view for existing internal items', () => {
    render(<NewsItemView content={{ title: 'News' }} />);
    expect(screen.getByText('Internal news body')).toBeTruthy();
  });

  it('uses the existing link view for external items', () => {
    render(<NewsItemView content={{ external_news: true, external_url: 'https://example.org/news' }} />);
    expect(screen.getByText('Original article').getAttribute('href')).toBe('https://example.org/news');
  });
});
