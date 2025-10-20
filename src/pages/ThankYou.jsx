import { CheckCircle, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function ThankYou() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="max-w-md mx-auto text-center">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          
          <h1 className="text-2xl font-bold text-slate-900 mb-4">Thank You!</h1>
          <p className="text-slate-600 mb-6">
            Your alumni registration application has been submitted successfully. 
            We'll review your application and get back to you within 2-3 business days.
          </p>
          
          <div className="space-y-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-[#1173d4] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#0f63b6] transition"
            >
              Return to Home
              <ArrowRight className="w-4 h-4" />
            </Link>
            
            <div className="text-sm text-slate-500">
              <p>Questions? Contact us at alumni@techvista.edu</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
