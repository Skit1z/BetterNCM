type ChannelListener = (...args: any[]) => void;

let installed = false;

/**
 * 网易云原生的 channel.registerCall 对同一事件会替换掉先前注册的回调。
 * 多个插件监听同一播放事件时会互相覆盖，例如 TaskBarLyrics 与 RNPNext
 * 同时监听 audioplayer.onPlayProgress，打开 RNPNext 详情页后任务栏歌词冻结。
 *
 * 在插件加载前包装 registerCall：每个事件只向原生注册一个分发器，
 * 再广播给全部插件回调，并隔离单个回调的异常。非函数回调保持原行为。
 */
export function installChannelMultiplexer(): void {
	if (installed) return;
	const channelObject = (window as any).channel;
	if (!channelObject || typeof channelObject.registerCall !== "function") return;

	try {
		const originalRegister = channelObject.registerCall.bind(channelObject);
		const listeners: Record<string, ChannelListener[]> = Object.create(null);
		const makeDispatcher = (name: string) => {
			return (...args: any[]) => {
				const callbacks = listeners[name];
				if (!callbacks?.length) return;
				for (const callback of callbacks.slice()) {
					try {
						callback.apply(channelObject, args);
					} catch (error) {
						console.error(
							`[BetterNCM] channel 事件 ${name} 的监听器执行失败`,
							error,
						);
					}
				}
			};
		};

		channelObject.registerCall = function (
			name: string,
			callback: ChannelListener,
		) {
			if (typeof callback !== "function") {
				return originalRegister(name, callback);
			}
			const callbacks =
				listeners[name] ?? (listeners[name] = []);
			callbacks.push(callback);
			if (callbacks.length === 1) {
				return originalRegister(name, makeDispatcher(name));
			}
			return undefined;
		};
		installed = true;
	} catch (error) {
		console.warn(
			"[BetterNCM] 无法为 channel.registerCall 安装多监听支持",
			error,
		);
	}
}
