import { getLevelTwoHeadings, stripFrontMatter, toHeadingId } from '@/shared/utils/markdown.utils';

describe('markdown utils', () => {
  it('removes front matter only at the start', () => {
    expect(stripFrontMatter('---\ntitle: x\n---\n# Doc\n---\n')).toBe('# Doc\n---\n');
    expect(stripFrontMatter('# Doc')).toBe('# Doc');
  });

  it('builds anchor ids that keep Bangla text', () => {
    expect(toHeadingId('৬. মোছা (Delete)')).toBe('৬-মোছা-delete');
  });

  it('lists level-2 headings in order', () => {
    expect(getLevelTwoHeadings('# A\n## ১. উদ্দেশ্য\ntext\n### sub\n## ২. রোল\n')).toEqual([
      { id: '১-উদ্দেশ্য', title: '১. উদ্দেশ্য' },
      { id: '২-রোল', title: '২. রোল' },
    ]);
  });
});
