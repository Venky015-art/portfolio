export function resolveInitialProgress(remote, cached, guest, fallbackUpdatedAt = new Date().toISOString()) {
  if (remote) {
    const localTime = cached.updatedAt ? Date.parse(cached.updatedAt) : 0;
    const cloudTime = remote.updated_at ? Date.parse(remote.updated_at) : 0;
    if (localTime > cloudTime) {
      return { state: cached.state, updatedAt: cached.updatedAt, shouldUpload: true, source: 'local' };
    }
    return { state: remote.progress, updatedAt: remote.updated_at || null, shouldUpload: false, source: 'cloud' };
  }

  const initial = cached.updatedAt ? cached : guest;
  return {
    state: initial.state,
    updatedAt: initial.updatedAt || fallbackUpdatedAt,
    shouldUpload: true,
    source: initial === cached ? 'local' : 'guest',
  };
}
