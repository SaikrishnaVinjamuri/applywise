import { prisma } from "@/lib/prisma";
import { DEV_USER_ID } from "@/lib/dev-user";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ProfileForm } from "./components/ProfileForm";
import { WorkExperienceSection } from "./components/WorkExperienceSection";
import { EducationSection } from "./components/EducationSection";
import { SkillsSection } from "./components/SkillsSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { CertificationsSection, SocialLinksSection, CoverLettersSection } from "./components/MiscSections";

export default async function ProfilePage() {
  const user = await prisma.user.findUnique({
    where: { id: DEV_USER_ID },
    include: {
      profile: true,
      workExperiences: { orderBy: { startDate: "desc" } },
      education: { orderBy: { startDate: "desc" } },
      skills: { orderBy: { category: "asc" } },
      projects: { orderBy: { createdAt: "desc" } },
      certifications: { orderBy: { issueDate: "desc" } },
      socialLinks: true,
      coverLetters: { orderBy: { createdAt: "desc" } },
    },
  });

  if (!user) return <p className="p-8 text-muted-foreground">User not found. Run seed first.</p>;

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <h1 className="text-2xl font-bold mb-1">Profile Vault</h1>
      <p className="text-muted-foreground text-sm mb-8">Your career data — entered once, used everywhere.</p>

      <Tabs defaultValue="basics">
        <TabsList className="flex flex-wrap h-auto gap-1 mb-6">
          <TabsTrigger value="basics">Basics</TabsTrigger>
          <TabsTrigger value="work">Work</TabsTrigger>
          <TabsTrigger value="education">Education</TabsTrigger>
          <TabsTrigger value="skills">Skills</TabsTrigger>
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="certifications">Certs</TabsTrigger>
          <TabsTrigger value="social">Social</TabsTrigger>
          <TabsTrigger value="covers">Cover Letters</TabsTrigger>
        </TabsList>

        <TabsContent value="basics">
          <ProfileForm profile={user.profile} />
        </TabsContent>

        <TabsContent value="work">
          <WorkExperienceSection items={user.workExperiences} />
        </TabsContent>

        <TabsContent value="education">
          <EducationSection items={user.education} />
        </TabsContent>

        <TabsContent value="skills">
          <SkillsSection items={user.skills} />
        </TabsContent>

        <TabsContent value="projects">
          <ProjectsSection items={user.projects} />
        </TabsContent>

        <TabsContent value="certifications">
          <CertificationsSection items={user.certifications} />
        </TabsContent>

        <TabsContent value="social">
          <SocialLinksSection items={user.socialLinks} />
        </TabsContent>

        <TabsContent value="covers">
          <CoverLettersSection items={user.coverLetters} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
