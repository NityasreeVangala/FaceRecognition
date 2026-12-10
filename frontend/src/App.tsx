
import { useState } from 'react'
import {
  Activity,
  Camera,
  CloudUpload,
  Fingerprint,
  ScanFace,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs'

function App() {
  const [activeTab, setActiveTab] = useState('upload')

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">

      {/* Header */}
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-600 p-2 text-white">
              <Fingerprint size={25} />
            </div>

            <div>
              <h1 className="text-xl font-bold">
                Face Recognition Platform
              </h1>
              <p className="text-xs text-slate-500">
                Secure AI-powered identity recognition
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <ShieldCheck size={18} className="text-green-600" />
            <span className="text-sm text-slate-600">
              Secure Workspace
            </span>
          </div>

        </div>
      </header>

      {/* Main content */}
      <main className="mx-auto max-w-7xl px-6 py-10">

        <div className="mb-8">
          <p className="mb-2 text-sm font-medium text-blue-600">
            FACE RECOGNITION SYSTEM
          </p>

          <h2 className="text-3xl font-bold tracking-tight">
            Welcome to your AI workspace
          </h2>

          <p className="mt-2 text-slate-500">
            Upload photographs, build your recognition model,
            and identify people in new images.
          </p>
        </div>

        {/* Status cards */}
        <div className="mb-8 grid gap-4 md:grid-cols-3">

          <Card>
            <CardContent className="flex items-center gap-4 p-5">
              <div className="rounded-lg bg-blue-100 p-3 text-blue-600">
                <Users size={23} />
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Enrolled People
                </p>
                <p className="text-2xl font-bold">0</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-4 p-5">
              <div className="rounded-lg bg-purple-100 p-3 text-purple-600">
                <Camera size={23} />
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Uploaded Images
                </p>
                <p className="text-2xl font-bold">0</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="flex items-center gap-4 p-5">
              <div className="rounded-lg bg-green-100 p-3 text-green-600">
                <Activity size={23} />
              </div>

              <div>
                <p className="text-sm text-slate-500">
                  Model Status
                </p>
                <p className="text-lg font-bold">Not Built</p>
              </div>
            </CardContent>
          </Card>

        </div>

        {/* Main tabs */}
        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="w-full"
        >

          <TabsList className="mb-6 grid h-auto w-full max-w-md grid-cols-2">
            <TabsTrigger value="upload" className="gap-2 py-3">
              <CloudUpload size={17} />
              Upload & Train
            </TabsTrigger>

            <TabsTrigger value="identify" className="gap-2 py-3">
              <ScanFace size={17} />
              Identify Faces
            </TabsTrigger>
          </TabsList>

          {/* Upload tab */}
          <TabsContent value="upload">

            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Sparkles className="text-blue-600" />

                  <CardTitle>
                    Build Your Recognition Model
                  </CardTitle>
                </div>

                <CardDescription>
                  Upload photographs containing people you want
                  your model to recognize.
                </CardDescription>
              </CardHeader>

              <CardContent>

                <div className="rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-12 text-center">

                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                    <CloudUpload size={32} />
                  </div>

                  <h3 className="text-lg font-semibold">
                    Upload your photographs
                  </h3>

                  <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
                    Select clear photographs containing the people
                    you want to enroll in your recognition system.
                  </p>

                  <Button className="mt-6" disabled>
                    <CloudUpload size={17} className="mr-2" />
                    Upload Photos
                  </Button>

                  <p className="mt-3 text-xs text-slate-400">
                    Upload functionality will be implemented next.
                  </p>

                </div>

                <div className="mt-6 flex flex-col justify-between gap-4 rounded-lg bg-slate-100 p-4 sm:flex-row sm:items-center">

                  <div>
                    <p className="font-medium">
                      Model Training
                    </p>

                    <p className="text-sm text-slate-500">
                      Your model has not been built yet.
                    </p>
                  </div>

                  <Button disabled>
                    Build Model
                  </Button>

                </div>

              </CardContent>
            </Card>

          </TabsContent>

          {/* Identify tab */}
          <TabsContent value="identify">

            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <ScanFace className="text-green-600" />

                  <CardTitle>
                    Identify People in an Image
                  </CardTitle>
                </div>

                <CardDescription>
                  Upload an image to identify enrolled people
                  and detect unknown faces.
                </CardDescription>
              </CardHeader>

              <CardContent>

                <div className="rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-12 text-center">

                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
                    <ScanFace size={32} />
                  </div>

                  <h3 className="text-lg font-semibold">
                    Upload an image for identification
                  </h3>

                  <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
                    Our recognition engine will eventually detect
                    faces, generate embeddings and identify people.
                  </p>

                  <Button className="mt-6" disabled>
                    <Camera size={17} className="mr-2" />
                    Select Image
                  </Button>

                  <p className="mt-3 text-xs text-slate-400">
                    Recognition functionality will be implemented later.
                  </p>

                </div>

              </CardContent>
            </Card>

          </TabsContent>

        </Tabs>

      </main>

      {/* Footer */}
      <footer className="border-t bg-white py-5 text-center text-sm text-slate-500">
        Face Recognition Platform · AI-powered recognition
      </footer>

    </div>
  )
}

export default App
