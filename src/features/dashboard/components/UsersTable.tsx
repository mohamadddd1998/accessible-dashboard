import Modal from "@/shared/components/modal";
import Table from "@/shared/components/table";
import { useState } from "react";

type User = {
  id: number;
  name: string;
  email: string;
};

const initialUsers: User[] = [
  { id: 1, name: "Ali Ahmadi", email: "ali@test.com" },
  { id: 2, name: "Sara Mohammadi", email: "sara@test.com" },
  { id: 3, name: "Reza Karimi", email: "reza@test.com" },
];

export default function UsersTable() {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [isDeleteModal, setDeleteModal] = useState(false);

  const handleDeleteUser = () => {
    setDeleteModal(true);
  };

  return (
    <>
      <Modal isOpen={isDeleteModal} onClose={() => setDeleteModal(false)} />
      <div className="container overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50 backdrop-blur-xl shadow-2xl shadow-black/20">
        <div className="px-6 py-5 border-b border-white/5 flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">Registered Users</h2>
          <span className="text-xs text-slate-400 bg-white/5 px-2 py-1 rounded-md">
            {users.length} Users
          </span>
        </div>
        <Table>
          <Table.Header>
            <tr>
              <Table.HeaderCell>ID</Table.HeaderCell>
              <Table.HeaderCell>Name</Table.HeaderCell>
              <Table.HeaderCell>Email</Table.HeaderCell>
              <Table.HeaderCell>Actions</Table.HeaderCell>
            </tr>
          </Table.Header>

          <Table.Body>
            {users.map((user) => (
              <Table.Row key={user.id}>
                <Table.Cell className="text-slate-400">{user.id}</Table.Cell>
                <Table.Cell className="font-medium text-white">
                  {user.name}
                </Table.Cell>
                <Table.Cell className="text-slate-300">{user.email}</Table.Cell>
                <Table.Cell className="flex gap-2">
                  <button className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-slate-700">
                    Edit
                  </button>
                  <button
                    className="rounded-lg bg-red-500/10 px-3 py-1.5 text-xs font-medium text-red-400 transition hover:bg-red-500/20"
                    onClick={handleDeleteUser}
                  >
                    Delete
                  </button>
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table>
      </div>
    </>
  );
}
