// @ts-check

(function (root, factory) {
  const ns = /** @type {Record<string, any>} */ (root).BhuMetricWeb || {};
  const api = factory(ns.config, ns.domUtils, ns.i18n);
  if (typeof module === 'object' && module && module.exports) {
    module.exports = api;
  }
  if (root && typeof root === 'object') {
    /** @type {Record<string, any>} */ (root).BhuMetricWeb = ns;
    ns.workflowTour = api;
  }
})(
  typeof globalThis !== 'undefined' ? globalThis : this,
  /**
   * @param {typeof import('../constants/config.js')} config
   * @param {typeof import('./domUtils.js')} domUtils
   * @param {typeof import('./I18nController.js')} i18n
   */
  function (config, domUtils, i18n) {
    /**
     * @description Initializes the 7-step interactive field video/poster workflow showcase.
     * @returns {void}
     */
    function init() {
      if (typeof document === 'undefined') {
        return;
      }
      const wfButtons = document.querySelectorAll('[data-wf-video]');
      const wfVideo = /** @type {HTMLVideoElement | null} */ (document.getElementById('tourVideo'));
      const wfCaption = document.getElementById('tourStepLabel');
      const wfPlayBtn = /** @type {HTMLButtonElement | null} */ (document.getElementById('tourPlayToggle'));
      const wfNextBtn = document.getElementById('tourNextStep');

      if (wfButtons.length === 0 || !wfVideo) {
        return;
      }

      let activeIdx = 0;

      /**
       * @description Updates play/pause button copy according to video playback state and active language.
       * @returns {void}
       */
      function syncPlayButtonLabel() {
        if (!wfPlayBtn || !wfVideo) return;
        const key = wfVideo.paused ? 'tour.playBtn' : 'tour.pauseBtn';
        wfPlayBtn.textContent = i18n.getText(key, wfVideo.paused ? 'Play' : 'Pause');
      }

      /**
       * @description Synchronizes active step caption text cleanly using localized data-wf-label attribute.
       * @returns {void}
       */
      function syncActiveCaption() {
        const target = wfButtons[activeIdx];
        if (!target || !wfCaption) return;
        const label = target.getAttribute('data-wf-label') || i18n.getText('tour.fallbackLabel', 'Workflow Step');
        wfCaption.textContent = label;
      }

      /**
       * @description Activates a specific workflow step clip, poster, and caption.
       * @param {number} idx Zero-based step index.
       * @returns {void}
       */
      function selectWorkflowStep(idx) {
        const target = wfButtons[idx];
        if (!target || !wfVideo) return;
        activeIdx = idx;

        wfButtons.forEach(function (btn, i) {
          const isCurrent = i === idx;
          btn.classList.toggle(config.UI_CLASSES.ACTIVE, isCurrent);
          btn.setAttribute('aria-selected', String(isCurrent));
        });

        const videoSrc = target.getAttribute('data-wf-video');
        const posterSrc = target.getAttribute('data-wf-poster');

        if (posterSrc) {
          wfVideo.setAttribute('poster', posterSrc);
        }
        if (videoSrc && wfVideo.getAttribute('src') !== videoSrc) {
          wfVideo.setAttribute('src', videoSrc);
          wfVideo.load();
          domUtils.playVideoSafely(wfVideo);
        }
        syncActiveCaption();
        if (wfPlayBtn) {
          wfPlayBtn.textContent = i18n.getText('tour.pauseBtn', 'Pause');
        }
      }

      wfButtons.forEach(function (btn, idx) {
        btn.addEventListener('click', function () {
          selectWorkflowStep(idx);
        });
      });

      if (wfPlayBtn) {
        wfPlayBtn.addEventListener('click', function () {
          if (wfVideo.paused) {
            domUtils.playVideoSafely(wfVideo);
            wfPlayBtn.textContent = i18n.getText('tour.pauseBtn', 'Pause');
          } else {
            wfVideo.pause();
            wfPlayBtn.textContent = i18n.getText('tour.playBtn', 'Play');
          }
        });
      }

      if (wfNextBtn) {
        wfNextBtn.addEventListener('click', function () {
          selectWorkflowStep((activeIdx + 1) % wfButtons.length);
        });
      }

      document.querySelectorAll('[data-jump-step]').forEach(function (jumpBtn) {
        jumpBtn.addEventListener('click', function () {
          const stepIdx = Number.parseInt(jumpBtn.getAttribute('data-jump-step') || '0', 10);
          if (!Number.isNaN(stepIdx)) {
            selectWorkflowStep(stepIdx);
            const tourSec = document.getElementById('workflow-tour');
            if (tourSec) {
              tourSec.scrollIntoView({ behavior: 'smooth' });
            }
          }
        });
      });

      i18n.subscribe(function () {
        syncActiveCaption();
        syncPlayButtonLabel();
      });
    }

    return Object.freeze({ init });
  }
);
