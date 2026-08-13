const titleMap: Record<string, string[]> = {
  ai: ['THE AI ALCHEMIST', 'THE ML ORACLE', 'THE NEURAL PROPHET'],
  ml: ['THE ML ORACLE', 'THE AI ALCHEMIST'],
  web3: ['THE CHAIN ARCHITECT', 'THE BLOCKCHAIN SAGE'],
  solidity: ['THE CHAIN ARCHITECT', 'THE DEFI WIZARD'],
  react: ['THE UI WIZARD', 'THE COMPONENT ARTISAN'],
  vue: ['THE VUE VIRTUOSO', 'THE UI WIZARD'],
  angular: ['THE ANGULAR ARCHITECT'],
  python: ['THE CODE SORCERER', 'THE PYTHON WHISPERER'],
  rust: ['THE SYSTEMS SHAMAN', 'THE MEMORY MAESTRO'],
  go: ['THE GOPHER GURU', 'THE CONCURRENCY KING'],
  ios: ['THE APP CRAFTSMAN', 'THE SWIFT SORCERER'],
  swift: ['THE SWIFT SORCERER', 'THE APP CRAFTSMAN'],
  android: ['THE ANDROID ALCHEMIST'],
  kotlin: ['THE KOTLIN KING'],
  fullstack: ['THE STACK SAGE', 'THE FULL STACK PHANTOM'],
  backend: ['THE API ARCHITECT', 'THE SERVER SENTINEL'],
  frontend: ['THE UI WIZARD', 'THE PIXEL PERFECTIONIST'],
  devops: ['THE PIPELINE PROPHET', 'THE INFRA SHAMAN'],
  cloud: ['THE CLOUD CONJURER', 'THE INFRA SHAMAN'],
  design: ['THE PIXEL PERFECTIONIST', 'THE UX ORACLE'],
  data: ['THE DATA DRIFTER', 'THE INSIGHT SEEKER'],
  security: ['THE SECURITY SORCERER', 'THE ZERO-DAY HUNTER'],
};

const fallbackTitles = [
  'THE BUILDER EXTRAORDINAIRE',
  'THE CODE ARTISAN',
  'THE SHIP-IT SENSEI',
  'THE HACK MAESTRO',
  'THE DIGITAL NOMAD',
];

export function generateBuilderTitle(stack: string): string {
  const lower = stack.toLowerCase();
  for (const [key, titles] of Object.entries(titleMap)) {
    if (lower.includes(key)) {
      return titles[Math.floor(Math.random() * titles.length)];
    }
  }
  return fallbackTitles[Math.floor(Math.random() * fallbackTitles.length)];
}
