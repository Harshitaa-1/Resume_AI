import React from 'react';
import Input from '../../../components/ui/Input';


const PersonalInfoForm = ({ formData, onChange, errors }) => {
  const handleChange = (field) => (e) => {
    onChange({ ...formData, [field]: e?.target?.value });
  };

  return (
    <div className="space-y-4 md:space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        <Input
          label="First Name"
          type="text"
          placeholder="John"
          value={formData?.firstName || ''}
          onChange={handleChange('firstName')}
          error={errors?.firstName}
          required
        />
        <Input
          label="Last Name"
          type="text"
          placeholder="Doe"
          value={formData?.lastName || ''}
          onChange={handleChange('lastName')}
          error={errors?.lastName}
          required
        />
      </div>
      <Input
        label="Email Address"
        type="email"
        placeholder="john.doe@example.com"
        value={formData?.email || ''}
        onChange={handleChange('email')}
        error={errors?.email}
        description="Your professional email address"
        required
      />
      <Input
        label="Phone Number"
        type="tel"
        placeholder="+1 (555) 123-4567"
        value={formData?.phone || ''}
        onChange={handleChange('phone')}
        error={errors?.phone}
        required
      />
      <Input
        label="Professional Title"
        type="text"
        placeholder="Senior Software Engineer"
        value={formData?.title || ''}
        onChange={handleChange('title')}
        error={errors?.title}
        description="Your current or desired job title"
        required
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        <Input
          label="City"
          type="text"
          placeholder="San Francisco"
          value={formData?.city || ''}
          onChange={handleChange('city')}
          error={errors?.city}
          required
        />
        <Input
          label="State/Province"
          type="text"
          placeholder="California"
          value={formData?.state || ''}
          onChange={handleChange('state')}
          error={errors?.state}
          required
        />
      </div>
      <Input
        label="LinkedIn Profile"
        type="url"
        placeholder="https://linkedin.com/in/johndoe"
        value={formData?.linkedin || ''}
        onChange={handleChange('linkedin')}
        error={errors?.linkedin}
        description="Optional: Add your LinkedIn profile URL"
      />
      <Input
        label="Portfolio/Website"
        type="url"
        placeholder="https://johndoe.com"
        value={formData?.portfolio || ''}
        onChange={handleChange('portfolio')}
        error={errors?.portfolio}
        description="Optional: Add your portfolio or personal website"
      />
    </div>
  );
};

export default PersonalInfoForm;