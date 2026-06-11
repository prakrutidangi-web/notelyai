INSERT INTO users (id, email, name)
VALUES
('11111111-1111-1111-1111-111111111111', 'prakruti@example.com', 'Prakruti Dangi'),
('22222222-2222-2222-2222-222222222222', 'admin@example.com', 'Workspace Admin'),
('33333333-3333-3333-3333-333333333333', 'editor@example.com', 'Workspace Editor'),
('44444444-4444-4444-4444-444444444444', 'viewer@example.com', 'Workspace Viewer');

INSERT INTO workspaces (id, name, description, owner_id)
VALUES
(
  'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
  'Product Research Workspace',
  'AI workspace for notes, documents, summaries, semantic search, and team knowledge.',
  '11111111-1111-1111-1111-111111111111'
);

INSERT INTO workspace_members (workspace_id, user_id, role)
VALUES
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '11111111-1111-1111-1111-111111111111', 'owner'),
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '22222222-2222-2222-2222-222222222222', 'admin'),
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '33333333-3333-3333-3333-333333333333', 'editor'),
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '44444444-4444-4444-4444-444444444444', 'viewer');

INSERT INTO notes (id, workspace_id, owner_id, title, content, status)
VALUES
(
  'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
  'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
  '11111111-1111-1111-1111-111111111111',
  'Product Planning Decisions',
  'We decided to prioritize semantic search, AI summaries, and workspace-level question answering before external integrations. The first release should focus on reliable ingestion, chunking, retrieval, and citations.',
  'active'
),
(
  'cccccccc-cccc-cccc-cccc-cccccccccccc',
  'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
  '33333333-3333-3333-3333-333333333333',
  'Customer Research Notes',
  'Users want one workspace where notes, documents, and project decisions can be searched together. Search results should include metadata, citations, and confidence-style scoring.',
  'active'
);

INSERT INTO tags (id, workspace_id, name)
VALUES
('dddddddd-dddd-dddd-dddd-dddddddddddd', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'planning'),
('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'research'),
('ffffffff-ffff-ffff-ffff-ffffffffffff', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'ai');

INSERT INTO note_tags (note_id, tag_id)
VALUES
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'dddddddd-dddd-dddd-dddd-dddddddddddd'),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'ffffffff-ffff-ffff-ffff-ffffffffffff'),
('cccccccc-cccc-cccc-cccc-cccccccccccc', 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee');