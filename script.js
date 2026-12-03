const menu = document.querySelector('.menu-toggle');
const header = document.querySelector('.site-header');
menu?.addEventListener('click', () => {
  const open = header.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});

const addMessagingWidget = () => {
  if (document.querySelector('.messaging-widget')) return;

  const widget = document.createElement('aside');
  widget.className = 'messaging-widget';
  widget.setAttribute('aria-label', 'Contact AE Cleaning Co.');
  widget.innerHTML = `
    <section class="messaging-widget__panel" id="ae-messaging-panel" aria-label="Message AE Cleaning Co." hidden>
      <button class="messaging-widget__close" type="button" aria-label="Close messaging options">×</button>
      <p class="messaging-widget__message">How can we help?</p>
      <div class="messaging-widget__actions">
        <a class="messaging-widget__text-button" href="sms:+14694940470" aria-label="Text AE Cleaning Co. at (469) 494-0470">Text Us</a>
        <a class="messaging-widget__form-link" href="contact.html#contact-form">Contact Form</a>
      </div>
    </section>
    <button class="messaging-widget__toggle" type="button" aria-expanded="false" aria-controls="ae-messaging-panel">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 11.5a8 8 0 0 1-8 8c-1.2 0-2.3-.2-3.3-.7L4 20l1.4-3.8A8 8 0 1 1 20 11.5Z" /><path d="M8 11.5h.01M12 11.5h.01M16 11.5h.01" /></svg>
      <span class="messaging-widget__toggle-label">Message us</span>
    </button>
  `;
  document.body.append(widget);

  const panel = widget.querySelector('.messaging-widget__panel');
  const toggle = widget.querySelector('.messaging-widget__toggle');
  const close = widget.querySelector('.messaging-widget__close');

  const setOpen = (open, restoreFocus = false) => {
    panel.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
    if (open) close.focus();
    if (!open && restoreFocus) toggle.focus();
  };

  toggle.addEventListener('click', () => setOpen(panel.hidden));
  close.addEventListener('click', () => setOpen(false, true));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !panel.hidden) setOpen(false, true);
  });
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', addMessagingWidget, { once: true });
} else {
  addMessagingWidget();
}
