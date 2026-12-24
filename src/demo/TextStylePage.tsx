import React from 'react';
import {
  Card,
  HorizontalDivider,
  type MiuixTextStyleKey,
  SmallTitle,
  Text,
  TopAppBar,
} from '../miuix';

export interface TextStylePageProps {
  scrollTop: number;
  overscrollY?: number;
  showTopAppBar: boolean;
}

const SAMPLE_CN = '天地玄黄 宇宙洪荒';
const SAMPLE_EN = 'The Quick Brown Fox Jumps';
const SAMPLE_NUM = '0123456789 !@#$%&';

interface Entry {
  key: MiuixTextStyleKey;
  spec: string;
}

const GROUPS: { title: string; entries: Entry[] }[] = [
  {
    title: '标题样式',
    entries: [
      { key: 'title1', spec: '32sp' },
      { key: 'title2', spec: '24sp' },
      { key: 'title3', spec: '20sp' },
      { key: 'title4', spec: '18sp' },
    ],
  },
  {
    title: '主标题样式',
    entries: [
      { key: 'headline1', spec: '17sp' },
      { key: 'headline2', spec: '16sp' },
    ],
  },
  {
    title: '正文样式',
    entries: [
      { key: 'subtitle', spec: '14sp / 粗体' },
      { key: 'main', spec: '17sp' },
      { key: 'paragraph', spec: '17sp / 行高 1.2em' },
      { key: 'body1', spec: '16sp' },
      { key: 'body2', spec: '14sp' },
      { key: 'button', spec: '17sp' },
    ],
  },
  {
    title: '注释样式',
    entries: [
      { key: 'footnote1', spec: '13sp' },
      { key: 'footnote2', spec: '11sp' },
    ],
  },
];

export const TextStylePage: React.FC = () => (
  <div style={{ padding: '0 12px' }}>
      {GROUPS.map((group) => (
        <React.Fragment key={group.title}>
          <SmallTitle text={group.title} style={{ paddingLeft: 16 }} />
          <Card insidePadding="4px 16px" style={{ marginBottom: 12 }}>
            {group.entries.map((entry, idx) => (
              <React.Fragment key={entry.key}>
                {idx > 0 && <HorizontalDivider />}
                <div style={{ padding: '12px 0' }}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      marginBottom: 6,
                    }}
                  >
                    <Text styleName="footnote1">{entry.key}</Text>
                    <Text styleName="footnote2" color="var(--miuix-on-surface-variant-summary)">
                      {entry.spec}
                    </Text>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <Text styleName={entry.key}>{SAMPLE_CN}</Text>
                    <Text styleName={entry.key}>{SAMPLE_EN}</Text>
                    <Text styleName={entry.key} color="var(--miuix-on-surface-variant-summary)">
                      {SAMPLE_NUM}
                    </Text>
                  </div>
                </div>
              </React.Fragment>
            ))}
          </Card>
        </React.Fragment>
      ))}
  </div>
);
