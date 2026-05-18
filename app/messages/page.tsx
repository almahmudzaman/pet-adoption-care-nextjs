'use client';

export default function MessagesPage() {
  return (
    <div className="min-h-screen bg-base-200 py-10">
      <div className="max-w-5xl mx-auto px-6">
        <h1 className="text-4xl font-bold mb-8">💬 Messages</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Conversations List */}
          <div className="lg:col-span-1 space-y-3">
            <div className="bg-base-100 p-4 rounded-xl cursor-pointer hover:bg-base-200">
              <p className="font-medium">Seller - Max's Owner</p>
              <p className="text-sm text-base-content/60">Hey, when can we schedule a meeting?</p>
            </div>
          </div>

          {/* Chat Area */}
          <div className="lg:col-span-2 bg-base-100 rounded-2xl h-[600px] flex flex-col">
            <div className="p-6 border-b">Chat with Max's Owner</div>
            <div className="flex-1 p-6 overflow-auto">
              {/* Messages will go here */}
            </div>
            <div className="p-4 border-t">
              <input type="text" placeholder="Type a message..." className="input input-bordered w-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}