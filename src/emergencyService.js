import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase';

export const handleEmergencySubmit = async (formData) => {
  try {
    const docRef = await addDoc(collection(db, 'distressCalls'), {
      type: formData.emergencyType?.toLowerCase(),
      severity: formData.severity?.toLowerCase(),
      location: formData.location,
      hotelName: formData.hotelName,
      hotelAddress: formData.hotelAddress,

      timestamp: serverTimestamp(),
      status: formData.severity?.toLowerCase() === 'major' ? 'new' : 'pending',
      assignedTo: null,
      acceptedAt: null,
      completedAt: null,

      additionalInfo: {
        "Full Name": formData.fullName || "Not provided",
        "Age": formData.age || "Not provided",
        "Contact Number": formData.contactNumber || "Not provided",
        "Emergency Contact Name": formData.emergencyContactName || "Not provided",
        "Emergency Contact Number": formData.emergencyContactNumber || "Not provided",
        "Additional Details": formData.additionalDetails || "None"
      }
    });

    console.log('Emergency call created with ID:', docRef.id);

  } catch (error) {
    console.error('Error creating emergency call:', error);
    alert('Failed to send emergency alert. Please try again or call directly.');
  }
};