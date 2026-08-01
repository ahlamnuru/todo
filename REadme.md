# Todo App

This is my todo app project from the Frontend Mentor challenge. I built the layout with HTML and Tailwind CSS, and I made it work with JavaScript.

## What it does

- You can add a new todo by typing in the input and pressing Enter
- You can check off a todo when it's done (the circle turns purple with a checkmark)
- You can delete a todo with the X button
- It shows how many items are left
- You can filter between All, Active, and Completed
- Clear Completed removes all the done todos at once
- Everything saves in localStorage, so if you refresh the page your todos are still there

## How I built it

I used Tailwind CSS for all the styling, no custom CSS file. For the header I used my own background picture with a purple/pink gradient on top of it so the text is still readable.

For the JavaScript, I kept my state (the list of todos) in one array, and every time something changes (add, delete, toggle, filter) I save it to localStorage and then re-render the whole list from that array. That way the page never gets out of sync with the data.

The checkbox was actually the trickiest part. A real checkbox can't be styled into a circle easily, so I hid the real checkbox and used a `<span>` next to it to draw the circle. When the checkbox is checked, the span turns purple and shows a checkmark.

## What I learned

- How to keep the DOM always matching my state instead of updating pieces of the page directly
- How to use Tailwind's `peer` classes to style one element based on another element's state
- How localStorage works for saving data between page reloads

## Files

- `index.html` – the structure and Tailwind classes
- `app.js` – all the logic
- `images/image.png` – my background picture for the header