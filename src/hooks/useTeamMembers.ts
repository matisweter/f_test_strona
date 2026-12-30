import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import type { TeamMember } from '@/types/team';

export type TeamMembersState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'success'; members: TeamMember[] };

const isTeamMember = (row: unknown): row is TeamMember => {
  if (typeof row !== 'object' || row === null) return false;
  const candidate = row as Record<string, unknown>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.full_name === 'string' &&
    typeof candidate.study_year === 'string' &&
    typeof candidate.study_field === 'string' &&
    typeof candidate.role === 'string' &&
    typeof candidate.photo_url === 'string' &&
    typeof candidate.is_highlighted === 'boolean' &&
    typeof candidate.sort_order === 'number'
  );
};

export function useTeamMembers(): TeamMembersState {
  const [state, setState] = useState<TeamMembersState>({ status: 'loading' });

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const { data, error } = await supabase
        .from('team_members')
        .select('id, full_name, study_year, study_field, role, photo_url, is_highlighted, sort_order')
        .order('sort_order', { ascending: true });

      if (cancelled) return;

      if (error || !Array.isArray(data) || !data.every(isTeamMember)) {
        setState({ status: 'error' });
        return;
      }

      setState({ status: 'success', members: data });
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
