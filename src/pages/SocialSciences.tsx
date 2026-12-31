import { Layout } from "@/components/layout/Layout";
import { PageHeader } from "@/components/shared/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { GraduationCap, Users, BookOpen, Heart, FileText, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

const educationPrinciples = [
  {
    title: "Holistic Learning",
    description: "Education in Islam encompasses spiritual, intellectual, and practical dimensions.",
    icon: BookOpen,
  },
  {
    title: "Character Building",
    description: "The goal of education is not just knowledge, but the development of noble character (akhlaq).",
    icon: Heart,
  },
  {
    title: "Community Focus",
    description: "Knowledge should benefit the community and contribute to social welfare.",
    icon: Users,
  },
  {
    title: "Lifelong Learning",
    description: "Seeking knowledge is obligatory from the cradle to the grave.",
    icon: GraduationCap,
  },
];

const researchPapers = [
  {
    title: "THE ETERNAL PATH OF CHARITY",
    downloadUrl: "https://drive.google.com/file/d/1cKvUAaCV0Yzx9vGkxH0eQbPTYLROGrje/view?usp=sharing",
  },
  {
    title: "Tawhidic Paradigm",
    downloadUrl: "https://drive.google.com/file/d/1wfMEnrzXPkCBrlRX36_yxgveZdtyF9gl/view?usp=sharing",
  },
  {
    title: "Spirituality in Islam",
    downloadUrl: "https://drive.google.com/file/d/1xQAxes4GkZB0H8Ih_tcZbhccAyMPW8GD/view?usp=sharing",
  },
  {
    title: "LEADERSHIP IN WORPLACES",
    downloadUrl: "https://drive.google.com/file/d/1pXqEjUr9wpRyfSYn3zoZ-fq699NaVBeQ/view?usp=sharing",
  },
  {
    title: "ISLAM-BASED EDUCATIONAL MODEL",
    downloadUrl: "https://drive.google.com/file/d/1OgYnHdOUGZ2l4-nSIQ7iQnm-ztK_4ejs/view?usp=sharing",
  },
  {
    title: "DIVINE FORCES AND LAWS IN MUSLIM SOCIETIES",
    downloadUrl: "https://drive.google.com/file/d/10XHWKZGiV9y-prIFGuPELuoIZWOtpV91/view?usp=sharing",
  },
  {
    title: "CONSUMERISM & WARNINGS FROM THE MERCIFUL",
    downloadUrl: "https://drive.google.com/file/d/1UZbfg8IJ8vdkzcnRpBUY5z34Fwzgeabp/view?usp=sharing",
  },
  {
    title: "CHARITY IN WORKPLACES",
    downloadUrl: "https://drive.google.com/file/d/1w_ng4_YgsZZb6fZtekO8XrOn0AaplH-p/view?usp=sharing",
  },
  {
    title: "The Divine Duties of the Viceroy",
    downloadUrl: "https://drive.google.com/file/d/1bTX7qIixLNiKSqhwj94lhNggGVuHDYC0/view?usp=drive_link",
  },
  {
    title: "Islamic Imperative for Literacy and Digital Skills",
    downloadUrl: "https://drive.google.com/file/d/1phGalaxsygORG0UdWhjUYiw8PugQ-9Hs/view?usp=drive_link",
  },
  {
    title: "Islamic Pedagogy and Teaching Strategies",
    downloadUrl: "https://drive.google.com/file/d/1eUX3TjPLxF83Oj8-eeRSKeNutp4qsWD7/view?usp=drive_link",
  },
  {
    title: "Leadership With The Shepherd's Mindset",
    downloadUrl: "https://drive.google.com/file/d/1mwR1X3bXY1ZbcqDG5OfewAgGdfjfe0ff/view?usp=drive_link",
  },
  {
    title: "Modern Applications of Prophetic Pedagogy",
    downloadUrl: "https://drive.google.com/file/d/14HMkahuaQjlHUBMsXh5VtVU31d8r5DdB/view?usp=drive_link",
  },
  {
    title: "Quran-Anchored Skills: Shura and Qawlan Layyinan",
    downloadUrl: "https://drive.google.com/file/d/19kBfYuL7XVlCZ5ozSeEFoXTow9Mw63oF/view?usp=sharing",
  },
  {
    title: "Quran-Anchored Skills: Tadabbur & Ijtihad",
    downloadUrl: "https://drive.google.com/file/d/1Qiv80tV0L9WuqL2z1z67NoDaBTDJLQey/view?usp=drive_link",
  },
];

const divineLoveChapters = [
  {
    title: "Chapter 1: The Night I Was Born Again",
    downloadUrl: "/divine-love/Chapter-1.pdf",
  },
  {
    title: "Chapter 2: Allah's Names of Beauty",
    downloadUrl: "/divine-love/Chapter-2.pdf",
  },
  {
    title: "Chapter 3: Ar-Rahman's Boundless Generosity",
    downloadUrl: "/divine-love/Chapter-3.pdf",
  },
  {
    title: "Chapter 4: The Qualities Al-Wadud Loves in His Servants",
    downloadUrl: "/divine-love/Chapter-4.pdf",
  },
  {
    title: "Chapter 5: The Prophet of Divine Love",
    downloadUrl: "/divine-love/Chapter-5.pdf",
  },
  {
    title: "Chapter 6: Following the Path of the Prophet (SAW)",
    downloadUrl: "/divine-love/Chapter-6.pdf",
  },
  {
    title: "Chapter 7: My Journey of Discovering Ar-Raheem's Gifts",
    downloadUrl: "/divine-love/Chapter-7.pdf",
  },
  {
    title: "Chapter 8: Expressing My Love for Al-Wadud",
    downloadUrl: "/divine-love/Chapter-8.pdf",
  },
  {
    title: "Chapter 9: The Eternal Spring",
    downloadUrl: "/divine-love/Chapter-9.pdf",
  },
];

const SocialSciences = () => {
  return (
    <Layout>
      <PageHeader
        title="Social Sciences & Education"
        subtitle="Islamic perspectives on society, education, and human development"
        verse={{
          text: "Read! In the name of your Lord who created. Created man from a clinging substance. Read! And your Lord is the Most Generous. Who taught by the pen. Taught man that which he knew not.",
          reference: "Quran 96:1-5"
        }}
      />

      <section className="py-12">
        <div className="container">
          <div className="max-w-5xl mx-auto space-y-12">
            {/* Islam-Based Educational Model */}
            <Card className="border-2 border-primary/20">
              <CardContent className="p-8 space-y-6">
                <h2 className="font-heading text-2xl font-bold text-foreground text-center">
                  A Look at an Islam-Based Educational Model
                </h2>
                <div className="space-y-4 text-foreground/80 leading-relaxed">
                  <p>
                    Since the Noble Quran is the book of Allah (SWT) and needed to be organically
                    integrated into every aspect of Muslim life, Islamic education has always
                    emphasized the connection between knowledge and faith.
                  </p>
                  <p>
                    The first word revealed to Prophet Muhammad (PBUH) was "Iqra" (Read),
                    establishing the importance of learning as a fundamental Islamic duty.
                    This divine instruction set the foundation for a civilization that would
                    lead the world in knowledge for centuries.
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Education Principles */}
            <div className="space-y-6">
              <h2 className="font-heading text-xl font-bold text-foreground text-center">
                Principles of Islamic Education
              </h2>
              <div className="grid gap-6 md:grid-cols-2">
                {educationPrinciples.map((principle) => (
                  <Card key={principle.title} className="border-2 border-border/50 hover:border-primary/30 transition-colors islamic-shadow">
                    <CardHeader className="pb-2">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
                          <principle.icon className="h-6 w-6 text-primary" />
                        </div>
                        <CardTitle className="font-heading text-lg">{principle.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{principle.description}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Research Papers */}
            <div className="space-y-6">
              <h2 className="font-heading text-2xl font-bold text-foreground text-center">
                Research by Zin Eddine Dadach
              </h2>
              <div className="text-center mb-6">
                <p className="text-sm text-muted-foreground italic">
                  "They said: 'Glory to You! We have no knowledge except what You taught us.
                  You, indeed You, are the All-Knowing, the Wise.'" — Quran 2:32
                </p>
              </div>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {researchPapers.map((paper) => (
                  <Card
                    key={paper.title}
                    className="border-2 border-border/50 hover:border-primary/30 transition-all islamic-shadow group"
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start gap-2">
                        <FileText className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <CardTitle className="font-heading text-sm leading-snug">
                          {paper.title}
                        </CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <Button
                        asChild
                        className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white font-medium shadow-md hover:shadow-lg transition-all"
                      >
                        <a
                          href={paper.downloadUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2"
                        >
                          <Download className="h-4 w-4" />
                          Download PDF
                        </a>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>


            {/* Divine Love */}
            <div className="space-y-6">
              <h2 className="font-heading text-2xl font-bold text-foreground text-center">
                Divine Love
              </h2>
              <div className="text-center mb-6">
                <p className="text-sm text-muted-foreground italic">
                  AL-WADUD — My Journey With Divine Love, by Zin Eddine Dadach
                </p>
              </div>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {divineLoveChapters.map((chapter) => (
                  <Card
                    key={chapter.title}
                    className="border-2 border-border/50 hover:border-primary/30 transition-all islamic-shadow group"
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-start gap-2">
                        <Heart className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                        <CardTitle className="font-heading text-sm leading-snug">
                          {chapter.title}
                        </CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <Button
                        asChild
                        className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white font-medium shadow-md hover:shadow-lg transition-all"
                      >
                        <a
                          href={chapter.downloadUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center gap-2"
                        >
                          <Download className="h-4 w-4" />
                          Download PDF
                        </a>
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Foundation and Soul */}
            <Card className="border-2 border-accent/30 bg-gradient-to-br from-card to-accent/5">
              <CardContent className="p-8 space-y-4">
                <h2 className="font-heading text-xl font-bold text-foreground text-center">
                  The Foundation and Soul of Islam
                </h2>
                <p className="text-center text-foreground/80">
                  Al-Aql (reason) and Al-Fitrah (natural disposition) are fundamental ways to
                  realize the reality of Al-Tawheed, which means the Oneness of Allah (SWT)
                  in His Lordship, worship, and Names and Attributes.
                </p>
                <div className="islamic-divider mx-auto max-w-xs" />
                <p className="text-sm italic text-center text-muted-foreground">
                  The pursuit of knowledge is not merely academic—it is an act of worship
                  that brings one closer to understanding the Creator.
                </p>
              </CardContent>
            </Card>

            {/* God-Consciousness in Workplace */}
            <Card className="border-2 border-secondary/30">
              <CardContent className="p-8 space-y-4">
                <h2 className="font-heading text-xl font-bold text-foreground text-center">
                  God-Consciousness in the Workplace
                </h2>
                <div className="space-y-3 text-foreground/80">
                  <p className="text-center">
                    Staying on a path of God-consciousness and charity in the workplace as a Muslim means:
                  </p>
                  <ul className="space-y-2 max-w-lg mx-auto">
                    <li className="flex items-start gap-2">
                      <span className="text-accent">•</span>
                      <span>Always presenting a smiling face to colleagues</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent">•</span>
                      <span>Maintaining honesty and integrity in all dealings</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent">•</span>
                      <span>Helping others without expecting reward</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent">•</span>
                      <span>Remembering that all work, when done with the right intention, is worship</span>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default SocialSciences;
