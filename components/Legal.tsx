import React from 'react';
import { Shield, Lock, FileText } from 'lucide-react';

export const PrivacyPolicy: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 sm:p-12 max-w-4xl mx-auto">
      <div className="mb-8 flex items-center gap-3">
        <div className="p-3 bg-brand-100 rounded-full text-brand-600">
          <Lock className="w-6 h-6" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900">Privacy Policy</h2>
      </div>

      <div className="prose prose-slate max-w-none text-slate-600">
        <p className="lead">Last updated: {new Date().toLocaleDateString()}</p>
        
        <h3>1. Introduction</h3>
        <p>
          Welcome to Mark My Words ("we," "our," or "us"). We respect your privacy and are committed to protecting it through our compliance with this policy.
          This policy describes the types of information we may collect from you or that you may provide when you visit the website and our practices for collecting, using, maintaining, protecting, and disclosing that information.
        </p>

        <h3>2. Information We Collect</h3>
        <p>
          <strong>Files and Content:</strong> We do not store your uploaded files on our servers. All file processing (parsing PDF, Word, Excel) happens 
          locally in your browser or is sent securely to Google's Gemini API for processing and is immediately returned to you. We do not retain copies of your documents.
        </p>
        <p>
          <strong>Usage Data:</strong> We may collect automatic data through cookies and analytics tools (like Google Analytics) to improve our service, including IP addresses, browser types, and access times.
        </p>

        <h3>3. How We Use Your Information</h3>
        <p>
          We use information that we collect about you or that you provide to us, including any personal information:
        </p>
        <ul>
          <li>To present our Website and its contents to you.</li>
          <li>To provide you with the file conversion services.</li>
          <li>To display advertisements (via Google AdSense) that are relevant to your interests.</li>
        </ul>

        <h3>4. Data Security</h3>
        <p>
          We have implemented measures designed to secure your personal information from accidental loss and from unauthorized access, use, alteration, and disclosure.
          Since file processing occurs largely client-side or via ephemeral API calls, your data exposure is minimized.
        </p>

        <h3>5. Third-Party Services</h3>
        <p>
          We use Google Gemini API for AI processing. By using this app, you acknowledge that data is sent to Google's servers for the purpose of generating the markdown content.
          Please refer to <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">Google's Privacy Policy</a> for more details.
        </p>
      </div>
    </div>
  );
};

export const TermsOfService: React.FC = () => {
  return (
    <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 sm:p-12 max-w-4xl mx-auto">
      <div className="mb-8 flex items-center gap-3">
        <div className="p-3 bg-brand-100 rounded-full text-brand-600">
          <FileText className="w-6 h-6" />
        </div>
        <h2 className="text-3xl font-bold text-slate-900">Terms of Service</h2>
      </div>

      <div className="prose prose-slate max-w-none text-slate-600">
        <p className="lead">Last updated: {new Date().toLocaleDateString()}</p>

        <h3>1. Acceptance of Terms</h3>
        <p>
          By accessing and using Mark My Words, you accept and agree to be bound by the terms and provision of this agreement.
        </p>

        <h3>2. Description of Service</h3>
        <p>
          Mark My Words provides a free online tool to convert various document formats into Markdown using Artificial Intelligence. 
          The service is provided "as is" and "as available".
        </p>

        <h3>3. User Conduct</h3>
        <p>
          You agree not to upload files that contain illegal, harmful, threatening, abusive, harassment, tortious, defamatory, vulgar, obscene, libelous, or invasive of another's privacy content.
          You retain full ownership and responsibility for the content you process using our tool.
        </p>

        <h3>4. Limitation of Liability</h3>
        <p>
          In no event shall Mark My Words be liable for any direct, indirect, incidental, special, consequential, or exemplary damages, 
          including but not limited to, damages for loss of profits, goodwill, use, data, or other intangible losses resulting from the use or the inability to use the service.
        </p>

        <h3>5. Modifications to Service</h3>
        <p>
          We reserve the right at any time to modify or discontinue, temporarily or permanently, the Service (or any part thereof) with or without notice.
        </p>
      </div>
    </div>
  );
};
