import { Card, CardContent } from "~/ui/atom/card"
import { Avatar, AvatarFallback, AvatarImage } from "~/ui/atom/avatar"
import { Badge } from "~/ui/atom/badge"
import { Button } from "~/ui/atom/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "~/ui/atom/dropdown-menu"
import { Calendar, CalendarRange, Mail, MapPin, MoreHorizontal } from "lucide-react"

export default function EmployeesCardList({ employees, getStatusColor, getRiskColor, onViewEmployee }) {
    return (
        <div className="grid gap-6">
            {employees.map((employee) => (
                <Card
                    key={employee.id}
                    className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02]"
                >
                    <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                            <div className="flex items-start gap-4">
                                <Avatar className="h-14 w-14 ring-2 ring-emerald-100 dark:ring-emerald-900">
                                    <AvatarImage src={employee.avatar || "/placeholder.svg"} />
                                    <AvatarFallback className="bg-gradient-to-br from-emerald-500 to-teal-500 text-white font-semibold">
                                        {employee.name
                                            .split(" ")
                                            .map((n) => n[0])
                                            .join("")}
                                    </AvatarFallback>
                                </Avatar>

                                <div className="flex-1">
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="text-xl font-semibold font-space-grotesk">{employee.name}</h3>
                                        <Badge className={`${getStatusColor(employee.status)} border-0 font-medium`}>
                                            {employee.status}
                                        </Badge>
                                        <Badge className={`${getRiskColor(employee.riskLevel)} border-0 font-medium`}>
                                            {employee.riskLevel} risk
                                        </Badge>
                                    </div>

                                    <div className="grid md:grid-cols-2 gap-4 text-sm">
                                        <div className="space-y-3">
                                            <div className="flex items-center gap-3">
                                                <div className="p-1.5 bg-muted rounded-lg">
                                                    <Mail className="h-3.5 w-3.5 text-muted-foreground" />
                                                </div>
                                                <span className="font-medium">{employee.email}</span>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <div className="p-1.5 bg-muted rounded-lg">
                                                    <CalendarRange className="h-3.5 w-3.5 text-muted-foreground" />
                                                </div>
                                                <span className="font-medium ">{employee.nationalIdType?.toUpperCase()}</span>
                                            </div>
                                        </div>

                                        <div className="space-y-3">
                                            <div className="flex items-center gap-3">
                                                <div className="p-1.5 bg-muted rounded-lg">
                                                    <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                                                </div>
                                                <span className="font-medium">{employee.timezone}</span>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <div className="p-1.5 bg-muted rounded-lg">
                                                    <Calendar className="h-3.5 w-3.5 text-muted-foreground" />
                                                </div>
                                                <span className="font-medium">
                                                    Added {new Date(employee.startDate).toLocaleDateString()}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-6 mt-4 text-xs text-muted-foreground bg-muted/30 rounded-lg p-3">
                                        <span className="font-medium">Employment: {employee.employmentType}</span>
                                        {employee.lastVerification && (
                                            <span className="font-medium">
                                                Last verified: {new Date(employee.lastVerification).toLocaleDateString()}
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="sm" className="hover:bg-muted">
                                        <MoreHorizontal className="h-4 w-4" />
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuItem onClick={() => onViewEmployee(employee)}>
                                        View Details
                                    </DropdownMenuItem>
                                    <DropdownMenuItem>Verify Employee</DropdownMenuItem>
                                    {/* <DropdownMenuItem>Send Alert</DropdownMenuItem>
                        <DropdownMenuItem>Edit Information</DropdownMenuItem>
                        <DropdownMenuItem className="text-red-600">Remove Employee</DropdownMenuItem> */}
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>

    )
}
