
/* =========================================
   BHASKAR CARTOON STUDIO
   ANIMATION TIMELINE MODULE
========================================= */

window.BhaskarAnimation = (() => {

  const STORAGE_KEY = "bhaskar_animation_v1";

  function getAll() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch (error) {
      return {};
    }
  }

  function saveAll(data) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return true;
  }

  function createTimeline(sceneId, duration = 10, fps = 30) {
    if (!sceneId) return null;

    const all = getAll();

    all[sceneId] = {
      sceneId,
      duration,
      fps,
      playhead: 0,
      tracks: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    saveAll(all);
    return all[sceneId];
  }

  function getTimeline(sceneId) {
    return getAll()[sceneId] || null;
  }

  function getOrCreate(sceneId) {
    return getTimeline(sceneId) || createTimeline(sceneId);
  }

  function updateTimeline(sceneId, changes = {}) {
    const all = getAll();
    if (!all[sceneId]) return null;

    all[sceneId] = {
      ...all[sceneId],
      ...changes,
      sceneId,
      updatedAt: new Date().toISOString()
    };

    saveAll(all);
    return all[sceneId];
  }

  function addTrack(sceneId, targetId, property) {
    const timeline = getOrCreate(sceneId);
    if (!timeline || !targetId || !property) return null;

    const track = {
      id: crypto.randomUUID(),
      targetId,
      property,
      keyframes: []
    };

    timeline.tracks.push(track);
    updateTimeline(sceneId, { tracks: timeline.tracks });

    return track;
  }

  function addKeyframe(sceneId, trackId, time, value) {
    const timeline = getTimeline(sceneId);
    if (!timeline) return null;

    const track = timeline.tracks.find(t => t.id === trackId);
    if (!track) return null;

    const keyframe = {
      id: crypto.randomUUID(),
      time: Math.max(0, Number(time) || 0),
      value,
      easing: "linear"
    };

    track.keyframes.push(keyframe);
    track.keyframes.sort((a, b) => a.time - b.time);

    updateTimeline(sceneId, { tracks: timeline.tracks });
    return keyframe;
  }

  function updateKeyframe(sceneId, trackId, keyframeId, changes) {
    const timeline = getTimeline(sceneId);
    if (!timeline) return null;

    const track = timeline.tracks.find(t => t.id === trackId);
    if (!track) return null;

    const frame = track.keyframes.find(k => k.id === keyframeId);
    if (!frame) return null;

    Object.assign(frame, changes);

    track.keyframes.sort((a, b) => a.time - b.time);
    updateTimeline(sceneId, { tracks: timeline.tracks });

    return frame;
  }

  function removeKeyframe(sceneId, trackId, keyframeId) {
    const timeline = getTimeline(sceneId);
    if (!timeline) return false;

    const track = timeline.tracks.find(t => t.id === trackId);
    if (!track) return false;

    track.keyframes = track.keyframes.filter(
      k => k.id !== keyframeId
    );

    updateTimeline(sceneId, { tracks: timeline.tracks });
    return true;
  }

  function removeTrack(sceneId, trackId) {
    const timeline = getTimeline(sceneId);
    if (!timeline) return false;

    timeline.tracks = timeline.tracks.filter(
      t => t.id !== trackId
    );

    updateTimeline(sceneId, { tracks: timeline.tracks });
    return true;
  }

  function setPlayhead(sceneId, time) {
    const timeline = getTimeline(sceneId);
    if (!timeline) return null;

    const playhead = Math.max(
      0,
      Math.min(Number(time) || 0, timeline.duration)
    );

    updateTimeline(sceneId, { playhead });
    return playhead;
  }

  function getValueAt(sceneId, trackId, time) {
    const timeline = getTimeline(sceneId);
    if (!timeline) return null;

    const track = timeline.tracks.find(t => t.id === trackId);
    if (!track || track.keyframes.length === 0) return null;

    const frames = [...track.keyframes].sort(
      (a, b) => a.time - b.time
    );

    if (time <= frames[0].time) return frames[0].value;

    const last = frames[frames.length - 1];
    if (time >= last.time) return last.value;

    for (let i = 0; i < frames.length - 1; i++) {
      const start = frames[i];
      const end = frames[i + 1];

      if (time >= start.time && time <= end.time) {
        if (
          typeof start.value !== "number" ||
          typeof end.value !== "number"
        ) {
          return time < end.time ? start.value : end.value;
        }

        const progress =
          (time - start.time) / (end.time - start.time);

        return start.value +
          (end.value - start.value) * progress;
      }
    }

    return null;
  }

  function exportTimeline(sceneId) {
    const timeline = getTimeline(sceneId);
    if (!timeline) return null;

    return JSON.stringify(timeline, null, 2);
  }

  function importTimeline(sceneId, json) {
    try {
      const timeline = JSON.parse(json);

      if (
        !timeline ||
        !Array.isArray(timeline.tracks)
      ) {
        return false;
      }

      const all = getAll();

      all[sceneId] = {
        ...timeline,
        sceneId,
        updatedAt: new Date().toISOString()
      };

      saveAll(all);
      return true;

    } catch (error) {
      return false;
    }
  }

  function deleteTimeline(sceneId) {
    const all = getAll();
    delete all[sceneId];
    saveAll(all);
    return true;
  }

  return {
    createTimeline,
    getTimeline,
    getOrCreate,
    updateTimeline,
    addTrack,
    addKeyframe,
    updateKeyframe,
    removeKeyframe,
    removeTrack,
    setPlayhead,
    getValueAt,
    exportTimeline,
    importTimeline,
    deleteTimeline
  };

})();
