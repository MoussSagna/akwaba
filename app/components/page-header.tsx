export function PageHeader({ title, text }: { title: string; text: string }) {
  return (
    <div className="grid items-end gap-x-14 gap-y-5 gutter pt-7 pb-11 lg:grid-cols-2">
      <h1 className="title-display">{title}</h1>
      <p className="max-w-[30em] text-[1.1875rem]">{text}</p>
    </div>
  )
}
