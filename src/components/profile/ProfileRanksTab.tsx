import React from 'react';
import { Check, Shield } from 'lucide-react';
import type { UserXpSummary } from '../../utils';

interface ProfileRanksTabProps {
  userSummary: UserXpSummary;
}

export const ProfileRanksTab: React.FC<ProfileRanksTabProps> = ({
  userSummary,
}) => {
  return (
    <section className="rounded-[3px] bg-[#1b1e25] border border-[#333846] overflow-hidden">
      <div className="px-6 py-4 bg-[#14161c] border-b border-[#333846] flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-lg font-bold text-[#f4f4f1]">
          Carreira de Patentes
        </h2>
        <span className="text-xs text-[#c9a227] tabular-nums">
          Nível atual: {userSummary.currentRank.level} de {userSummary.ranks.length}
        </span>
      </div>

      <div className="divide-y divide-[#252933]">
        {userSummary.ranks.map((rank) => {
          const isUnlocked = userSummary.xp >= rank.minXp;
          const isCurrent = rank.level === userSummary.currentRank.level;

          return (
            <div
              key={rank.level}
              className={`px-6 py-3.5 flex items-center justify-between gap-4 ${
                isCurrent ? 'bg-[#7f142b]/25' : ''
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`w-8 h-8 rounded-[3px] flex items-center justify-center shrink-0 border ${
                    isCurrent
                      ? 'bg-[#0a0a0c] border-[#c9a227] text-[#c9a227]'
                      : isUnlocked
                      ? 'bg-[#0a0a0c] border-[#333846] text-[#dfba46]'
                      : 'bg-[#14161c] border-[#252933] text-[#6d7688]'
                  }`}
                >
                  {isUnlocked ? (
                    isCurrent ? (
                      <Shield className="w-4 h-4" />
                    ) : (
                      <Check className="w-4 h-4" />
                    )
                  ) : (
                    <span className="text-xs font-semibold tabular-nums">
                      {rank.level}
                    </span>
                  )}
                </div>

                <div className="min-w-0">
                  <div
                    className={`text-sm font-semibold truncate ${
                      isUnlocked ? 'text-[#f4f4f1]' : 'text-[#98a1b2]'
                    }`}
                  >
                    {rank.title}
                    {isCurrent && (
                      <span className="ml-2 text-xs font-medium text-[#dfba46]">
                        Atual
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-[#98a1b2] truncate">
                    {rank.navy} · {rank.airForce}
                  </div>
                </div>
              </div>

              <span className="text-xs font-medium text-[#c8cdd6] tabular-nums shrink-0">
                {rank.minXp.toLocaleString('pt-BR')} XP
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
};
