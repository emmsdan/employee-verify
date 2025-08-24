import { Badge } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "~/ui/atom/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "~/ui/atom/dialog";

export default function SelectedEmployeeModal({ getStatusColor, getRiskColor, selectedEmployee, isModalOpen, setIsModalOpen }) {
    return (

        <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="text-2xl font-space-grotesk">Employee Details</DialogTitle>
            </DialogHeader>
            {selectedEmployee && (
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <Avatar className="h-16 w-16 ring-2 ring-emerald-100 dark:ring-emerald-900">
                    <AvatarImage src={selectedEmployee.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="bg-gradient-to-br from-emerald-500 to-teal-500 text-white font-semibold text-lg">
                      {selectedEmployee.name
                        .split(" ")
                        .map((n: string) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-xl font-semibold font-space-grotesk">{selectedEmployee.name}</h3>
                    <p className="text-muted-foreground">{selectedEmployee.role}</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="bg-muted/30 rounded-lg p-4">
                      <h4 className="font-semibold mb-2">Basic Information</h4>
                      <div className="space-y-2 text-sm">
                        <div>
                          <span className="text-muted-foreground">Email:</span>{" "}
                          <span className="font-medium">{selectedEmployee.email}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Identity Type:</span>{" "}
                          <span className="font-medium">{selectedEmployee.nationalIdType}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Timezone:</span>{" "}
                          <span className="font-medium">{selectedEmployee.timezone}</span>
                        </div>
                      </div>
                    </div>

                    <div className="bg-muted/30 rounded-lg p-4">
                      <h4 className="font-semibold mb-2">Employment Details</h4>
                      <div className="space-y-2 text-sm">
                        <div>
                          <span className="text-muted-foreground">Employer:</span>{" "}
                          <span className="font-medium">{selectedEmployee.employerName}</span>
                        </div>
                        {/* <div>
                          <span className="text-muted-foreground">Position:</span>{" "}
                          <span className="font-medium">{selectedEmployee.position}</span>
                        </div> */}
                        <div>
                          <span className="text-muted-foreground">Added on:</span>{" "}
                          <span className="font-medium">
                            {new Date(selectedEmployee.recentStartDate).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="bg-muted/30 rounded-lg p-4">
                      <h4 className="font-semibold mb-2">Verification Status</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2">
                          <span className="text-muted-foreground">Status:</span>
                          <Badge className={`${getStatusColor(selectedEmployee.status)} border-0 font-medium`}>
                            {selectedEmployee.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-muted-foreground">Risk Level:</span>
                          <Badge className={`${getRiskColor(selectedEmployee.riskLevel)} border-0 font-medium`}>
                            {selectedEmployee.riskLevel}
                          </Badge>
                        </div>
                        {selectedEmployee.lastVerification && (
                          <div>
                            <span className="text-muted-foreground">Last Verified:</span>{" "}
                            <span className="font-medium">
                              {new Date(selectedEmployee.lastVerification).toLocaleDateString()}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="bg-muted/30 rounded-lg p-4">
                      <h4 className="font-semibold mb-2">Employment History</h4>
                      <div className="space-y-2 text-sm">
                        <div>
                          <span className="text-muted-foreground">Number of Employments:</span>{" "}
                          <span className="font-medium">{selectedEmployee.numberOfEmployments}</span>
                        </div>
                        <div>
                          <span className="text-muted-foreground">Employment Type:</span>{" "}
                          <span className="font-medium">{selectedEmployee.employmentType}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

    )
}