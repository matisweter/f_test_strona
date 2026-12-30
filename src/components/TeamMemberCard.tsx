import type { TeamMember } from '@/types/team';

type TeamMemberCardProps = {
  member: TeamMember;
};

export function TeamMemberCard({ member }: TeamMemberCardProps) {
  return (
    <article
      className={`glass group relative flex h-32 overflow-hidden rounded-leaf transition-[transform,box-shadow] duration-700 ease-fluid hover:-translate-y-1 hover:shadow-2xl hover:shadow-accent/20 ${
        member.is_highlighted ? 'border-accent/60 shadow-xl shadow-accent/20' : ''
      }`}
    >
      <div className="absolute inset-y-0 left-0 w-2/5">
        <img
          src={member.photo_url}
          alt={member.full_name}
          loading="lazy"
          className="h-full w-full object-cover [mask-image:linear-gradient(to_right,#000_55%,transparent)] [-webkit-mask-image:linear-gradient(to_right,#000_55%,transparent)] transition-transform duration-1000 ease-fluid group-hover:scale-105"
        />
      </div>

      <div className="relative ml-auto flex h-full w-3/5 flex-col justify-center gap-1 overflow-hidden py-2 pl-4 pr-5">
        <p className="line-clamp-2 italic text-[10px] text-white/85">
          {member.study_year} · {member.study_field}
        </p>
        <h3 className="line-clamp-2 text-base leading-tight text-white">{member.full_name}</h3>
        <p className="line-clamp-3 text-xs leading-snug text-white/90">{member.role}</p>
      </div>
    </article>
  );
}