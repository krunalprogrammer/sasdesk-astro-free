// Generic click-to-switch tabs: clicking a trigger inside `containerSelector`
// adds `activeTriggerClass` to it (removing it from every other trigger) and
// shows the matching pane by adding `activePaneClass` to whichever pane
// shares its `data-w-tab` attribute value. Reusable for any tab-style UI —
// see FAQs.astro for the calling pattern. If a section needs extra behavior
// on tab change (e.g. animating something else in sync), add a second,
// independent click listener alongside this call rather than editing this
// function — keeps it generic for every other caller.
export function initTabs(containerSelector, { triggerSelector, paneSelector, activeTriggerClass, activePaneClass }) {
	const container = document.querySelector(containerSelector);
	if (!container) return;

	const triggers = container.querySelectorAll(triggerSelector);
	const panes = container.querySelectorAll(paneSelector);

	if (!triggers.length) return;

	triggers.forEach((trigger) => {
		trigger.addEventListener('click', (event) => {
			event.preventDefault();

			const targetTab = trigger.getAttribute('data-w-tab');

			triggers.forEach((el) => el.classList.remove(activeTriggerClass));
			trigger.classList.add(activeTriggerClass);

			panes.forEach((pane) => {
				pane.classList.toggle(activePaneClass, pane.getAttribute('data-w-tab') === targetTab);
			});
		});
	});
}
