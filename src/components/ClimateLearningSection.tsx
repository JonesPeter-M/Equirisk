import React, { useState } from 'react';
import { ArrowRight, X, Flame, Waves, HeartPulse, Scale } from './Icons';

interface EducationalPost {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  content: string;
  readTime: string;
  icon: React.ReactNode;
}

const POSTS: EducationalPost[] = [
  {
    id: 'heatwave-stress',
    category: 'Thermal Stress & Health',
    title: 'Understanding Extreme Heat & Wet-Bulb Stress in Urban Tenements',
    excerpt:
      'How high relative humidity paired with surface temperatures prevents human sweat evaporation in non-ventilated informal housing.',
    content: `When ambient temperatures reach 38°C with 75% relative humidity (frequent in coastal zones like Chennai and Kanniyakumari), the human body cannot shed heat through perspiration alone. In dense tin-roof and kutcha dwellings without air-conditioning or cross-ventilation, indoor heat indices routinely spike past 44°C.

Key Mitigations:
1. Cool-roof reflective white coatings that lower indoor ceiling temperatures by 3-4°C.
2. Adjusted work windows (6:00 AM - 10:30 AM) for outdoor MGNREGA and construction laborers.
3. Rapid deployment of oral rehydration salts (ORS) and ice-pack clinics at transit hubs.`,
    readTime: '3 min read',
    icon: <Flame className="w-5 h-5 text-[#B7791F]" />,
  },
  {
    id: 'saline-intrusion',
    category: 'Coastal Hydrology',
    title: 'Flood, Drought & Saltwater Intrusion in Southern Marine Belts',
    excerpt:
      'Why prolonged dry periods collapse shallow freshwater lenses and salinize village borewells across fishing hamlets.',
    content: `In coastal districts like Kanniyakumari, prolonged dry spells and reduced river inflows cause groundwater tables to drop. As fresh groundwater pressure recedes, dense seawater migrates inland through coastal aquifers.

Shallow drinking water borewells become brackish, forcing artisanal fishing families to spend up to 25% of their daily earnings buying private bottled water.

Key Mitigations:
1. Pre-emptive deployment of mobile reverse osmosis (RO) dispensing tankers.
2. Restoration of coastal sand dunes and mangrove buffers to retard saline ingress.
3. Rainwater recharge shafts installed in community irrigation tanks.`,
    readTime: '4 min read',
    icon: <Waves className="w-5 h-5 text-sky-700" />,
  },
  {
    id: 'equity-rationale',
    category: 'Public Interest Tech',
    title: 'Climate Vulnerability & Equity: Why Equal Aid is Not Equitable',
    excerpt:
      'Evaluating why directing relief purely by commercial asset value leaves low-income agrarian populations behind.',
    content: `If a disaster relief fund allocates resources strictly by monetary loss, wealthy districts with commercial skyscrapers and industrial parks absorb the majority of relief capital.

However, a marginal farmer with rainfed millets losing one season of crop suffers existential ruin: debt bondage, distress sale of dairy cows, and pulled children from school.

By weighting vulnerability indicators (Poverty rate 30%, Kutcha housing, and Healthcare travel times), EquiRisk ensures that public relief is directed to where human survival and coping buffers are lowest.`,
    readTime: '4 min read',
    icon: <HeartPulse className="w-5 h-5 text-rose-700" />,
  },
  {
    id: 'tri-pillar-formula',
    category: 'Algorithm Architecture',
    title: 'The Tri-Pillar Math: Hazard (50%) + Exposure (20%) + Vulnerability (30%)',
    excerpt:
      'A transparent walkthrough of the multi-criteria formula used across Tamil Nadu demonstration districts.',
    content: `EquiRisk computes a normalized 0 to 100 composite index for every administrative unit:

1. Hazard (50%): Physical anomaly severity. Rainfall departure from normal, SPEI drought index, and temperature anomaly multiplied by El Niño scenario intensity.
2. Exposure (20%): Demographic and spatial concentration of people, assets, and cultivated land situated in the hazard perimeter.
3. Vulnerability (30%): Living standard deficits including headcount poverty (% BPL), distance to all-weather health centres, and informal housing.

Resulting ranks create a balanced decision-support signal for District Collectors and humanitarian responders.`,
    readTime: '5 min read',
    icon: <Scale className="w-5 h-5 text-[#1F513B]" />,
  },
];

interface ClimateLearningSectionProps {
  onViewMethodology: () => void;
}

export const ClimateLearningSection: React.FC<ClimateLearningSectionProps> = ({
  onViewMethodology,
}) => {
  const [selectedPost, setSelectedPost] = useState<EducationalPost | null>(null);

  return (
    <section id="learning" className="py-16 sm:py-20 lg:py-24 bg-white/80 backdrop-blur-[1px]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 text-left">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-widest text-[#1F513B] block">
              Climate Learning & Explanations
            </span>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold text-[#143326] tracking-tight leading-tight">
              Educational Resources
            </h2>
            <p className="text-base sm:text-lg text-[#334155] leading-relaxed">
              Explore concise, plain-language primers on climate hazards, heat stress, coastal salinity, and the ethics of climate equity algorithms.
            </p>
          </div>

          <button
            onClick={onViewMethodology}
            className="px-5 py-3 rounded-xl bg-white hover:bg-[#EDF3EF] text-[#143326] border border-[#DCE5DF] font-bold text-sm flex items-center gap-2 cursor-pointer transition-colors shrink-0 min-h-[44px]"
          >
            <span>Full Methodology View</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>

        {/* 4 Equal-Height Educational Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {POSTS.map((post) => (
            <div
              key={post.id}
              className="h-full p-6 rounded-2xl bg-white border border-[#DCE5DF] shadow-xs hover:shadow-md transition-all flex flex-col justify-between gap-5"
            >
              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="w-10 h-10 rounded-xl bg-[#F4F7F5] border border-[#DCE5DF] flex items-center justify-center shrink-0">
                    {post.icon}
                  </div>
                  <span className="text-xs text-[#64748B] font-mono">
                    {post.readTime}
                  </span>
                </div>

                <span className="text-xs font-bold uppercase tracking-wider text-[#1F513B] block">
                  {post.category}
                </span>

                <h3 className="font-display text-lg font-bold text-[#143326] leading-snug">
                  {post.title}
                </h3>

                <p className="text-sm text-[#334155] leading-relaxed">
                  {post.excerpt}
                </p>
              </div>

              <div className="pt-4 border-t border-[#DCE5DF]">
                <button
                  onClick={() => setSelectedPost(post)}
                  className="w-full py-2.5 px-4 rounded-xl bg-[#F4F7F5] hover:bg-[#143326] text-[#143326] hover:text-white border border-[#DCE5DF] hover:border-[#143326] text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer min-h-[42px]"
                >
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Educational Article Reader Modal */}
      {selectedPost && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0F172A]/60 backdrop-blur-sm overflow-y-auto"
        >
          <div className="bg-white border border-[#DCE5DF] w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[88vh]">
            <div className="p-6 border-b border-[#DCE5DF] bg-[#F4F7F5] flex items-start justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-[#1F513B] block">
                  {selectedPost.category} · {selectedPost.readTime}
                </span>
                <h3 id="article-title" className="font-display text-xl sm:text-2xl font-extrabold text-[#143326]">
                  {selectedPost.title}
                </h3>
              </div>
              <button
                onClick={() => setSelectedPost(null)}
                aria-label="Close article"
                className="p-2 rounded-xl text-[#475569] hover:text-[#143326] bg-white border border-[#DCE5DF] transition-colors cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto text-base text-[#334155] leading-relaxed whitespace-pre-line">
              {selectedPost.content}
            </div>

            <div className="p-5 border-t border-[#DCE5DF] bg-[#F4F7F5] flex justify-end">
              <button
                onClick={() => setSelectedPost(null)}
                className="px-6 py-2.5 rounded-xl bg-[#143326] hover:bg-[#1F513B] text-white text-sm font-bold cursor-pointer transition-colors min-h-[42px]"
              >
                Close Article
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
