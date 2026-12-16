export type Theme = {
  background: string; ink: string; green: string; blue: string; purple: string; red: string; paper: string;
};

export const defaultTheme: Theme = {
  background: "#fffefa", ink: "#252b28", green: "#74ab45", blue: "#3788ae",
  purple: "#9976b9", red: "#d66b60", paper: "#fafcf7",
};

export const sizes = { sceneTitle: 38, body: 30, caption: 24, worldTitle: 85, worldSubtitle: 39 } as const;

/** 手绘抖动幅度（SVG 用户单位）。3.4 在 1280×620 面板上明显，又不会糊掉 1.6px 线宽的细密网格。 */
export const roughScale = 3.4;
