import { WorkspaceRepository } from "../repositories/workspace.repository";
import { ApiError } from "../utils/ApiError";

export class WorkspaceService {
  constructor(private readonly workspaceRepository = new WorkspaceRepository()) {}

  async createWorkspace(input: {
    name: string;
    description?: string;
    ownerId: string;
  }) {
    return this.workspaceRepository.create(input);
  }

  async getWorkspace(workspaceId: string) {
    const workspace = await this.workspaceRepository.findById(workspaceId);

    if (!workspace) {
      throw ApiError.notFound("Workspace not found");
    }

    return workspace;
  }

  async listWorkspaces(userId: string) {
    return this.workspaceRepository.listForUser(userId);
  }
}