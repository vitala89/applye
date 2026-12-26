import { clamp, progress, smooth } from '../ui/motion/easing';

export const STEPS = ['Score', 'Draft', 'Review', 'Submit'] as const;

export const SCORE = 72;

/** Everything the app window shows at one moment of the scroll. */
export interface SceneState {
  /** 0..1, how much of the title is lit. */
  readonly title: number;
  /** 1 while the title is visible, 0 once the window has taken its place. */
  readonly titleOpacity: number;
  /** 0..1, how far the window has grown. */
  readonly grow: number;
  /** Index of the current step. */
  readonly step: number;
  /** 0..1 fill of each step's bar. */
  readonly fills: readonly number[];
  readonly score: number;
}

/** The last frame, used without motion and before scripts run. */
export const FINISHED: SceneState = {
  title: 1,
  titleOpacity: 1,
  grow: 1,
  step: STEPS.length - 1,
  fills: STEPS.map(() => 1),
  score: SCORE,
};

/** The scene at `p`, where 0 is the moment it pins and 1 the moment it lets go. */
export function sceneAt(p: number): SceneState {
  const played = progress(p, 0.34, 0.96) * STEPS.length;
  return {
    title: progress(p, -0.16, 0.1),
    titleOpacity: 1 - progress(p, 0.14, 0.26),
    grow: smooth(progress(p, 0.08, 0.36)),
    step: Math.min(STEPS.length - 1, Math.floor(played)),
    fills: STEPS.map((_, i) => clamp(played - i)),
    score: Math.round(SCORE * smooth(clamp(played / 0.55))),
  };
}
