import { Card, CardContent } from "~/ui/atom/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "~/ui/atom/table"
import { Avatar, AvatarFallback, AvatarImage } from "~/ui/atom/avatar"
import { Badge } from "~/ui/atom/badge"
import { Button } from "~/ui/atom/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "~/ui/atom/dropdown-menu"
import { MoreHorizontal, Eye } from "lucide-react"

export default function EmployeesTable({ employees, getStatusColor, getRiskColor, onViewEmployee }) {
  return (
    <Card className="border-0 shadow-lg">
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-muted">
              <TableHead className="font-semibold">Employee</TableHead>
              <TableHead className="font-semibold">Status</TableHead>
              <TableHead className="font-semibold">Risk Level</TableHead>
              <TableHead className="font-semibold">Timezone</TableHead>
              <TableHead className="font-semibold">Added Date</TableHead>
              <TableHead className="font-semibold">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {employees.map((employee) => (
              <TableRow key={employee.id} className="hover:bg-muted/30 transition-colors">
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 ring-2 ring-emerald-100 dark:ring-emerald-900">
                      <AvatarImage src={employee.avatar || "/placeholder.svg"} />
                      <AvatarFallback className="bg-gradient-to-br from-emerald-500 to-teal-500 text-white font-semibold text-sm">
                        {employee.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold">{employee.name}</div>
                      <div className="text-sm text-muted-foreground">{employee.email}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge className={`${getStatusColor(employee.status)} border-0 font-medium`}>
                    {employee.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge className={`${getRiskColor(employee.riskLevel)} border-0 font-medium`}>
                    {employee.riskLevel}
                  </Badge>
                </TableCell>
                <TableCell className="font-medium">{employee.timezone}</TableCell>
                <TableCell className="font-medium">{new Date(employee.startDate).toLocaleDateString()}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm" className="hover:bg-muted">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => onViewEmployee(employee)}>
                        <Eye className="h-4 w-4 mr-2" />
                        View Details
                      </DropdownMenuItem>
                      <DropdownMenuItem>Verify Employee</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
