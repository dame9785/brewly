import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/admin/categories/categories')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/admin/categories/categories"!</div>
}
