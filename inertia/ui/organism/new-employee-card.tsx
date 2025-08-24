import { Users, } from "lucide-react"
import { Card, CardHeader, CardTitle, CardContent } from "../atom/card"
import { Badge } from "~/ui/atom/badge"

export const NewEmployeeCard = ({employees}: { employees: any[] })=>{
    if(!employees || employees.length === 0) return null
    return (
     
       <Card>
            <CardHeader>
              <CardTitle className="font-space-grotesk flex items-center">
                <Users className="h-5 w-5 mr-2" />
                Added Employees ({employees.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {employees.map((employee) => (
                  <div
                    key={employee.id}
                    className="flex items-center justify-between p-3 border border-border rounded-lg"
                  >
                    <div>
                      <p className="font-medium">
                        {employee.firstName} {employee.lastName}
                      </p>
                      <p className="text-sm text-muted-foreground">{employee.companyEmail}</p>
                      <p className="text-xs text-muted-foreground">
                        {employee.nationalIdType?.toUpperCase()}: {employee.nationalId}
                      </p>
                    </div>
                    <div className="text-right">
                      <Badge variant="secondary">{employee.status}</Badge>
                      <p className="text-xs text-muted-foreground mt-1">Added: {employee.addedDate}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
    )
}