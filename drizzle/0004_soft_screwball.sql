ALTER TABLE "chats" ALTER COLUMN "frameId" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "chats" ALTER COLUMN "createdBy" SET NOT NULL;--> statement-breakpoint
ALTER TABLE "frames" ADD CONSTRAINT "frames_projectId_projects_projectId_fk" FOREIGN KEY ("projectId") REFERENCES "public"."projects"("projectId") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "projects" ADD CONSTRAINT "projects_createdBy_users_email_fk" FOREIGN KEY ("createdBy") REFERENCES "public"."users"("email") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "frames" ADD CONSTRAINT "frames_frameId_unique" UNIQUE("frameId");--> statement-breakpoint
ALTER TABLE "projects" ADD CONSTRAINT "projects_projectId_unique" UNIQUE("projectId");