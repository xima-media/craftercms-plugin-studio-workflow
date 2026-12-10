import { useMemo, useState } from 'react';
import type { MouseEvent } from 'react';

import useActiveSite from '@craftercms/studio-ui/hooks/useActiveSite';
import { getDashletFilterSystemTypeGroups, setDashletFilterSystemTypeGroups } from '@craftercms/studio-ui/utils/state';
import type { FilterSystemTypeGroups } from '@craftercms/studio-ui/models/SystemType';

import { DASHLET_FILTER_GROUPS } from '../components/dashboard/dashletCommons';

/** The state of a dashlet filter, see {@link useDashletFilterState}. */
export interface DashletFilterState {
  /** The groups currently ticked, `['all']` while the filter is off. */
  selectedKeys: FilterSystemTypeGroups[];
  /** The Studio system types the selected groups stand for, empty while the filter is off. */
  selectedTypes: string[];
  /** Ticks or unticks one group, meant as the `onChange` of the filter menu. */
  onChange(event: MouseEvent, key: string): void;
}

/**
 * Holds the filter selection of one dashlet and remembers it per project, the way Studio's dashlets do.
 *
 * Studio's own hook of this name cannot be imported: it reaches its options through a module that also pulls in
 * the whole `@mui/icons-material` barrel, which the plugin build would have to bundle. The selection is written
 * to the same storage keys, so a Studio dashlet and this one read each other's choices.
 *
 * @param storageKey the name this dashlet's selection is stored under.
 * @return the selection along with the types it stands for, see {@link DashletFilterState}.
 *
 * @author XIMA MEDIA GmbH
 * @since 1.0.0
 */
export function useDashletFilterState(storageKey: string): DashletFilterState {
  const { uuid } = useActiveSite();
  const [selectedKeys, setSelectedKeys] = useState<FilterSystemTypeGroups[]>(
    () => getDashletFilterSystemTypeGroups(uuid, storageKey) ?? ['all']
  );

  const selectedTypes = useMemo(
    () =>
      DASHLET_FILTER_GROUPS.filter((group) => selectedKeys.includes(group.key)).reduce(
        (types, group) => types.concat(group.types),
        [] as string[]
      ),
    [selectedKeys]
  );

  const onChange = (event: MouseEvent, key: string) => {
    const group = key as FilterSystemTypeGroups;
    let updated: FilterSystemTypeGroups[];
    if (group === 'all') {
      updated = ['all'];
    } else if (selectedKeys.includes(group)) {
      updated = selectedKeys.filter((selected) => selected !== group);
    } else {
      updated = [...selectedKeys.filter((selected) => selected !== 'all'), group];
    }
    if (updated.length === 0) {
      updated = ['all'];
    }
    setSelectedKeys(updated);
    setDashletFilterSystemTypeGroups(uuid, storageKey, updated);
  };

  return { selectedKeys, selectedTypes, onChange };
}

export default useDashletFilterState;
