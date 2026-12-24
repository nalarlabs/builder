// Preview only: checks that the fields are filled, says so, and forgets everything. It sends and saves nothing.
const form = document.querySelector<HTMLFormElement>('[data-join]')!
const done = form.querySelector<HTMLElement>('[data-done]')!
const inputs = [...form.querySelectorAll<HTMLInputElement>('input[type="text"]')]

const check = (input: HTMLInputElement) => {
  const ok = input.value.trim() !== ''
  document.getElementById(`${input.id}-err`)!.hidden = ok
  if (ok) input.removeAttribute('aria-invalid')
  else input.setAttribute('aria-invalid', 'true')
  return ok
}
form.addEventListener('submit', (e) => {
  e.preventDefault()
  done.textContent = ''
  const missing = inputs.filter((i) => !check(i))
  if (missing.length) return missing[0].focus()
  form.reset()
  done.textContent = done.dataset.text!
})
form.addEventListener('input', (e) => {
  const input = e.target as HTMLInputElement
  if (input.hasAttribute('aria-invalid')) check(input)
})
// A "waitlist" or "talk with us" link opens the form with that choice already made.
document.querySelectorAll<HTMLElement>('a[data-want]').forEach((a) => a.addEventListener('click', () => {
  form.querySelector<HTMLInputElement>(`input[name="want"][value="${a.dataset.want}"]`)!.checked = true
}))
