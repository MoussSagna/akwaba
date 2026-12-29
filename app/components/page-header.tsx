export function PageHeader({ title, text }: { title: string; text: string }) {
  return (
    <div className="grid items-end gap-x-14 gap-y-5 gutter pt-7 pb-11 lg:grid-cols-2">
      <h1 className="rise title-display">{title}</h1>
      <p style={{ '--step': 1 }} className="rise max-w-[30em] text-[1.1875rem]">
        {text}
      </p>
    </div>
  )
}
