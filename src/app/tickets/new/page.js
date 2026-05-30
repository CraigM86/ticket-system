'use client'

import { useRef } from "react"

export default function CreateTicket() {
  const ticketTitleRef = useRef(null);
  const ticetDescriptionRef = useRef(null);

  return (
    <article>
      <h3>Create a new ticket</h3>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          alert("TODO: Add new ticket");
        }}
      >
        <input ref={ticketTitleRef} placeholder="add a title" />
        <textarea
          ref={ticketTitleRef}
          placeholder="Add a comment" />
        <button type="submit">Create ticket now</button>
      </form>
    </article>
  )
}
