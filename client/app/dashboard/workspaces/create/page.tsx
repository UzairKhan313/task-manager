"use client";

import WorkspaceForm from "@/components/workspace/workspaceForm";

const CreateWorkspacePages = () => {
  return (
    <div className=" flex items-center justify-center p-6">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-lg p-8">
        {/* Header */}
        <h1 className="text-2xl font-bold text-gray-800 mb-4">
          Create New Workspace
        </h1>
        <p className="text-sm text-gray-500 mb-6">
          Fill in the details below to create a new workspace.
        </p>

        {/* Workspace Form */}
        <WorkspaceForm />
      </div>
    </div>
  );
};

export default CreateWorkspacePages;
