// Public browser configuration. The publishable key is designed for client-side use; never place a service_role or secret key here.
const SUPABASE_URL = "https://nnmpqnmnzlxysmbfooor.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_va9W-x0lVgW4BfAtyqHJLA_aT6d0evC";
const client = window.supabase?.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

const form = document.getElementById("message-form");
if (form) {
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const status = document.getElementById("form-status");
    const sender_name = document.getElementById("sender").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!client) {
      status.textContent = "Message service could not load. Please try again later.";
      return;
    }
    if (!sender_name || !message || sender_name.length > 60 || message.length > 2000) {
      status.textContent = "Please check the name and message lengths.";
      return;
    }

    const button = form.querySelector('button[type="submit"]');
    button.disabled = true;
    status.textContent = "Sending...";
    const { error } = await client.from("inbox_messages").insert({ sender_name, message });
    button.disabled = false;

    if (error) {
      console.error(error);
      status.textContent = "The message could not be sent. Please try again later.";
      return;
    }
    form.reset();
    status.textContent = "Message sent. Thanks for reaching out.";
  });
}