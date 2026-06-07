const form = document.getElementById('contact-form');
const status = document.getElementById('contact-status');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  status.textContent = 'Sending message...';

  const data = {
    name: form.name.value.trim(),
    email: form.email.value.trim(),
    message: form.message.value.trim(),
  };

  if (!data.name || !data.email || !data.message) {
    status.textContent = 'Please complete all fields.';
    return;
  }

  try {
    const response = await fetch('/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || 'Unable to send message.');
    }

    status.textContent = 'Message sent — thank you!';
    form.reset();
  } catch (error) {
    console.error(error);
    status.textContent = 'Sorry, message could not be sent. Please try again later.';
  }
});
