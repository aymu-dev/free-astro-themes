/**
 * Types and sample copy for the analytics cards section. Pages pass their own
 * props; these defaults only make <AnalyticsCards /> render on its own.
 */

export interface AnalyticsCard {
  title: string;
  text: string;
}

/** Labels and sample numbers drawn in the two mockups. */
export interface AnalyticsMockup {
  heatmap: { title: string; days: string[]; hours: string[] };
  sales: { title: string; period: string; values: string[]; months: string[] };
}

export const mockupDefaults: AnalyticsMockup = {
  heatmap: {
    title: 'Visitor Activity',
    days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    hours: ['09', '10', '11', '12', '13', '14', '15', '16', '17'],
  },
  sales: {
    title: 'Revenue report',
    period: 'Daily',
    values: ['$9,140', '$5,380', '$4,720', '$6,410', '$7,960', '$7,580', '$7,820'],
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
  },
};

export const defaults = {
  title: 'The key to growing your business faster.',
  cards: [
    {
      title: 'Deeper audience insight.',
      text: 'Rich audience data sits at the core of smart planning and helps your whole team uncover the business insights that matter.',
    },
    {
      title: 'Clearer sales reporting.',
      text: 'Live sales reports turn your daily numbers into clear trends, so every choice rests on facts you can trust.',
    },
  ] as AnalyticsCard[],
};
