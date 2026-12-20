const base = 'https://nvcthqzzmmsibgxtydyk.supabase.co/rest/v1/';
const apikey = 'sb_publishable_J-S1OvN7j77lGQmT-cC76w_7koB7SQA';

// Сессия передаётся при вызове. Гостевой прогресс браузера остаётся отдельно.
async function request(session, path, body) {
  if (!session?.access_token || !session.user?.id) throw new Error('Войдите в аккаунт');
  const headers = { apikey, Authorization: 'Bearer ' + session.access_token };
  const options = { headers, cache: 'no-store', credentials: 'omit', redirect: 'error' };
  if (body) {
    headers['Content-Type'] = 'application/json';
    headers.Prefer = 'resolution=merge-duplicates,return=minimal';
    options.method = 'POST';
    options.body = JSON.stringify(body);
  }
  const response = await fetch(base + path, options);
  if (!response.ok) throw new Error('Ошибка доступа к кабинету (' + response.status + ')');
  if (!body) return response.json();
}

export async function getProfile(session) {
  const filter = new URLSearchParams({ id: 'eq.' + session?.user?.id, select: 'display_name,role,class_id' });
  const rows = await request(session, 'profiles?' + filter);
  return rows[0] ?? null;
}

export async function getProgress(session, activityId) {
  const filter = new URLSearchParams({
    user_id: 'eq.' + session?.user?.id, activity_id: 'eq.' + activityId, select: 'state'
  });
  const rows = await request(session, 'practice_progress?' + filter);
  return rows[0]?.state ?? null;
}

export function saveProgress(session, activityId, state) {
  return request(session, 'practice_progress?on_conflict=user_id,activity_id', {
    activity_id: activityId, state
  });
}
