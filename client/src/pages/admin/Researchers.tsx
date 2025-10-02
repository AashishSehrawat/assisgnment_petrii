import axios from "axios"
import { CheckCircle, XCircle } from "lucide-react"
import { useEffect, useState } from "react"
import { Badge } from "../../components/ui/badge"
import { Button } from "../../components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table"

const Researchers = () => {
  const [profiles, setProfiles] = useState<any[]>([])

  const fetchProfiles = async () => {
    try {
      const response = await axios.get("http://localhost:3000/api/admin/users", {
        withCredentials: true
      })
      const data = response.data.data
      setProfiles(data)
    } catch (error) {
      console.error("Error fetching profiles:", error)
    }
  }

  const approveUser = async (id: string) => {
    try {
      const response = await axios.put(`http://localhost:3000/api/admin/updateUser/${id}`, {}, {
        withCredentials: true
      })
      const data = response.data.data
      setProfiles(prev =>
        prev.map(user => (user._id === data._id ? data : user))
      )
    } catch (error) {
      console.error("Error approving user:", error)
    }
  }
  console.log("profiles", profiles)
  useEffect(() => {
    fetchProfiles()
  }, [])

  return (
    <div className="container mx-auto py-8 px-4">
      <header className="mb-8">
        <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
          User Management
        </h1>
        <p className="text-muted-foreground">Approve or manage users in the system</p>
      </header>

      <div className="rounded-lg border bg-card shadow-elegant">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="font-semibold">Name</TableHead>
              <TableHead className="font-semibold">Status</TableHead>
              <TableHead className="text-right font-semibold">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {profiles.length === 0 ? (
              <TableRow>
                <TableCell colSpan={3} className="text-center text-muted-foreground py-8">
                  No users found
                </TableCell>
              </TableRow>
            ) : (
              profiles.map((profile) => (
                <TableRow key={profile._id}>
                  <TableCell className="font-medium">{profile.name}</TableCell>
                  <TableCell>
                    {profile.approved ? (
                      <Badge variant="default" className="gap-1">
                        <CheckCircle className="h-3 w-3" />
                        Approved
                      </Badge>
                    ) : (
                      <Badge variant="secondary" className="gap-1">
                        <XCircle className="h-3 w-3" />
                        Not Approved
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      size="sm"
                      disabled={profile.approved}
                      onClick={() => approveUser(profile._id)}
                    >
                      Approve
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

export default Researchers