import { Suspense } from "react"
import StudentsTable from "./components/StudentsTable"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function StudentsPage() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Estudiantes</h1>
          <p className="text-muted-foreground">
            Gestiona los estudiantes de tu organización
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Lista de Estudiantes</CardTitle>
        </CardHeader>
        <CardContent>
          <Suspense fallback={<div className="text-center py-8">Cargando estudiantes...</div>}>
            <StudentsTable />
          </Suspense>
        </CardContent>
      </Card>
    </div>
  )
}