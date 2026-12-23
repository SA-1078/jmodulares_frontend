import { useState } from 'react';
import { updateProfileApi } from '../api/account.api';
import { getApiErrorMessage } from '../api/http';
import { useAuth } from '../context/AuthContext';
import {
  getSavedProfile,
  type ProfileFields,
  type ProfileSection,
  SECTION_FIELDS,
} from '../utils/accountProfile';

interface SectionMessage {
  section: ProfileSection;
  type: 'success' | 'error';
  text: string;
}

/** Perfil editable: lo no guardado se conserva al cambiar de sección. */
export function useProfileForm() {
  const { user, refreshUser } = useAuth();
  const [draft, setDraft] = useState<Partial<ProfileFields>>({});
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<SectionMessage | null>(null);

  const saved = getSavedProfile(user);
  const values: ProfileFields = { ...saved, ...draft };

  const change = (patch: Partial<ProfileFields>) => {
    setMessage(null);
    setDraft((prev) => ({ ...prev, ...patch }));
  };

  const isDirty = (section: ProfileSection) =>
    SECTION_FIELDS[section].some((key) => values[key].trim() !== saved[key]);

  const save = async (section: ProfileSection) => {
    const fields = SECTION_FIELDS[section];
    setSaving(true);
    setMessage(null);
    try {
      // Los vacíos también se envían: así se puede borrar un dato guardado.
      await updateProfileApi(
        Object.fromEntries(fields.map((key) => [key, values[key].trim()])),
      );
      await refreshUser();
      setDraft((prev) => {
        const next = { ...prev };
        fields.forEach((key) => delete next[key]);
        return next;
      });
      setMessage({ section, type: 'success', text: 'Cambios guardados.' });
    } catch (err: unknown) {
      setMessage({
        section,
        type: 'error',
        text: getApiErrorMessage(err, 'No se pudieron guardar los cambios.'),
      });
    } finally {
      setSaving(false);
    }
  };

  return { saved, values, change, isDirty, save, saving, message };
}
