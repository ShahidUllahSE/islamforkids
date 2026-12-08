export type StoryCategory = {
  id: string
  label: string
  icon: string
}

export type StoryPage = {
  title: string
  text: string
}

export type Story = {
  id: string
  categoryId: string
  title: string
  titleUrdu: string
  summary: string
  minutes: number
  ages: string
  moral: string
  coverEmoji: string
  pages: StoryPage[]
}

export const storyCategories: StoryCategory[] = [
  { id: 'all', label: 'All Stories', icon: '📚' },
  { id: 'prophets', label: 'Prophets', icon: '🌙' },
  { id: 'companions', label: 'Companions', icon: '⭐' },
  { id: 'morals', label: 'Good Manners', icon: '💛' },
  { id: 'animals', label: 'Animals', icon: '🐦' },
]

export const stories: Story[] = [
  {
    id: 'yunus',
    categoryId: 'prophets',
    title: 'Prophet Yunus and the Whale',
    titleUrdu: 'حضرت یونس اور مچھلی',
    summary: 'A story about patience, dua, and never giving up on Allah’s mercy.',
    minutes: 4,
    ages: 'Ages 5–10',
    moral: 'When we make a mistake, we turn back to Allah with a sincere heart.',
    coverEmoji: '🐋',
    pages: [
      {
        title: 'A messenger is sent',
        text: 'Long ago, Allah sent Prophet Yunus (peace be upon him) to a town whose people were not listening. He called them to worship Allah alone and to be kind.',
      },
      {
        title: 'A hard moment',
        text: 'When many people still refused, Yunus felt sad and left the town. Soon a great storm rose on the sea, and he was cast into the deep water.',
      },
      {
        title: 'Inside the whale',
        text: 'Allah caused a huge whale to swallow him — not to hurt him, but to keep him safe in the dark. There, Yunus remembered Allah and made a beautiful dua.',
      },
      {
        title: 'Allah answers',
        text: 'Allah heard his dua and saved him. The people of his town also turned back to Allah. This story teaches us that Allah’s mercy is always near.',
      },
    ],
  },
  {
    id: 'nuh',
    categoryId: 'prophets',
    title: 'Prophet Nuh and the Ark',
    titleUrdu: 'حضرت نوح اور کشتی',
    summary: 'How patience and trust in Allah helped save the believers.',
    minutes: 5,
    ages: 'Ages 5–10',
    moral: 'Keep doing good even when it takes a long time — Allah sees your effort.',
    coverEmoji: '⛵',
    pages: [
      {
        title: 'Calling to Allah',
        text: 'Prophet Nuh (peace be upon him) invited his people to worship Allah for many years. Some listened, but many laughed and turned away.',
      },
      {
        title: 'Build the ark',
        text: 'Allah told Nuh to build a big ark. People mocked him for building a ship on dry land, but Nuh trusted Allah and kept working.',
      },
      {
        title: 'The flood',
        text: 'When the flood came, the believers and pairs of animals boarded the ark. Those who refused were left behind by their own choice.',
      },
      {
        title: 'A new beginning',
        text: 'After the waters calmed, the ark rested safely. Allah rewarded patience and faith with a fresh start.',
      },
    ],
  },
  {
    id: 'ibrahim-birds',
    categoryId: 'prophets',
    title: 'Prophet Ibrahim’s Trust',
    titleUrdu: 'حضرت ابراہیم کا بھروسہ',
    summary: 'A gentle story about trusting Allah with a brave heart.',
    minutes: 3,
    ages: 'Ages 4–9',
    moral: 'Tawakkul means trying our best and trusting Allah with the rest.',
    coverEmoji: '🕊️',
    pages: [
      {
        title: 'A curious question',
        text: 'Prophet Ibrahim (peace be upon him) loved Allah deeply. He wanted to understand Allah’s power in a way his heart could feel.',
      },
      {
        title: 'Allah shows a sign',
        text: 'Allah showed him a wonderful sign with birds, teaching that bringing life and guiding creation belongs to Allah alone.',
      },
      {
        title: 'A heart at peace',
        text: 'Ibrahim’s faith grew even stronger. He became a beautiful example of someone who trusts Allah completely.',
      },
    ],
  },
  {
    id: 'abu-bakr',
    categoryId: 'companions',
    title: 'Abu Bakr, the Truthful Friend',
    titleUrdu: 'ابو بکر صدیق',
    summary: 'How honesty and friendship made Abu Bakr so special.',
    minutes: 3,
    ages: 'Ages 6–11',
    moral: 'A true friend stands with the truth, even when it is hard.',
    coverEmoji: '🤝',
    pages: [
      {
        title: 'A trusted friend',
        text: 'Abu Bakr (may Allah be pleased with him) was the closest friend of Prophet Muhammad (peace be upon him). People called him As-Siddiq — the truthful.',
      },
      {
        title: 'Believing at once',
        text: 'When the Prophet shared news of the Night Journey, some people doubted. Abu Bakr believed immediately because he knew the Prophet never lied.',
      },
      {
        title: 'Kind and brave',
        text: 'He spent his wealth to free people and help the poor. His story teaches kids that truth and kindness make a hero.',
      },
    ],
  },
  {
    id: 'sharing-dates',
    categoryId: 'morals',
    title: 'The Boy Who Shared His Dates',
    titleUrdu: 'کھجور بانٹنے والا لڑکا',
    summary: 'A short story about generosity at snack time.',
    minutes: 2,
    ages: 'Ages 4–8',
    moral: 'Sharing a little can bring a lot of happiness.',
    coverEmoji: '🌴',
    pages: [
      {
        title: 'A small bag of dates',
        text: 'Yusuf had three sweet dates after school. His friend Adam looked hungry but was too shy to ask.',
      },
      {
        title: 'A kind choice',
        text: 'Yusuf remembered that Allah loves those who share. He smiled and gave Adam one date, then another to his little sister.',
      },
      {
        title: 'Happy hearts',
        text: 'Yusuf had only one date left, but his heart felt full. Sharing made everyone happier — including him.',
      },
    ],
  },
  {
    id: 'saying-sorry',
    categoryId: 'morals',
    title: 'Amina Says Sorry',
    titleUrdu: 'آمنہ معافی مانگتی ہے',
    summary: 'Learning to fix a mistake with a kind apology.',
    minutes: 2,
    ages: 'Ages 4–8',
    moral: 'Saying sorry and making things right is a sign of a strong heart.',
    coverEmoji: '💗',
    pages: [
      {
        title: 'An accident',
        text: 'Amina bumped her cousin’s block tower by mistake. Her cousin looked sad, and Amina felt a twist in her tummy.',
      },
      {
        title: 'A brave apology',
        text: 'Instead of running away, Amina said, “I’m sorry. Can I help rebuild it?” They built an even taller tower together.',
      },
      {
        title: 'Peace returns',
        text: 'Saying sorry turned a bad moment into a happy one. Allah loves when we fix our mistakes kindly.',
      },
    ],
  },
  {
    id: 'ant-of-sulaiman',
    categoryId: 'animals',
    title: 'The Ant and Prophet Sulaiman',
    titleUrdu: 'چیونٹی اور حضرت سلیمان',
    summary: 'Even a tiny ant’s words matter to a wise prophet.',
    minutes: 3,
    ages: 'Ages 5–10',
    moral: 'Be careful with others — even the smallest creatures deserve kindness.',
    coverEmoji: '🐜',
    pages: [
      {
        title: 'An army on the move',
        text: 'Prophet Sulaiman (peace be upon him) could understand the speech of animals. One day his army was marching through a valley.',
      },
      {
        title: 'The ant warns',
        text: 'A little ant called out, “O ants, enter your homes so Sulaiman and his army do not crush you without noticing!”',
      },
      {
        title: 'A smile of thanks',
        text: 'Sulaiman smiled and thanked Allah for this gift. He was careful, and the ants were safe. Wisdom includes being gentle.',
      },
    ],
  },
  {
    id: 'hoopoe',
    categoryId: 'animals',
    title: 'The Hoopoe’s Message',
    titleUrdu: 'ہدہد کا پیغام',
    summary: 'A clever bird brings important news to Prophet Sulaiman.',
    minutes: 3,
    ages: 'Ages 6–11',
    moral: 'Useful knowledge should be shared to help others do good.',
    coverEmoji: '🦚',
    pages: [
      {
        title: 'A missing bird',
        text: 'One day Prophet Sulaiman noticed the hoopoe was missing from his gathering of birds.',
      },
      {
        title: 'News from far away',
        text: 'The hoopoe returned with news of a people who were not worshipping Allah. Sulaiman listened carefully.',
      },
      {
        title: 'A wise plan',
        text: 'With wisdom and beautiful manners, Sulaiman invited them toward the truth. The hoopoe’s message helped start something good.',
      },
    ],
  },
]
