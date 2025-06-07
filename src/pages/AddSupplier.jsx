import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { StyledCard, FormBox, Column, Title, StyledButton } from "../Style/AddSupplier.jsx";
import SupplierDetailsLeft from '../components/AddSupplier/SupplierDetailsLeft.jsx';
import SupplierDetailsRight from '../components/AddSupplier/SupplierDetailsRight.jsx';

const AddSupplier = () => {
    const navigate = useNavigate();
    const [name, setName] = useState('');
    const [image, setImage] = useState(null);
    const [Type, setType] = useState('');
    const [description, setDescription] = useState('');
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    const validate = () => {
        const newErrors = {};
        if (!name.trim()) newErrors.name = 'Name is required';
        if (!Type.trim()) newErrors.Type = 'Supplier type is required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        setIsSubmitting(true);

        const newSupplier = {
            supplierType: Type,
            name,
            rank: 0,
            description,
            history: []
            // image,id
        };

        try {
            const response = await axios.post('http://localhost:3000/supplier', newSupplier);
            console.log('Supplier created:', response.data);
            
            // קבלת ה-ID של הספק החדש מהתגובה של השרת
            const newSupplierId = response.data.supplier?._id || response.data._id;
            
            if (newSupplierId) {
                // ניווט לעמוד DisplaySupplier עם ה-ID החדש
                navigate(`/supplier/${newSupplierId}`);
            } else {
                console.error('No supplier ID returned from server');
                alert('Supplier created but could not navigate to details page');
            }
        } catch (error) {
            console.error('Error creating supplier:', error.response?.data || error.message);
            alert('Failed to create supplier. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <StyledCard>
            <Title>Add New Supplier</Title>
            <FormBox component="form">
                <Column>
                    <SupplierDetailsLeft
                        name={name}
                        setName={setName}
                        image={image}
                        setImage={setImage}
                        errors={errors}
                    />
                </Column>
                <Column right>
                    <SupplierDetailsRight
                        supplierType={Type}
                        setSupplierType={setType}
                        description={description}
                        setDescription={setDescription}
                        errors={errors}
                    />
                </Column>
            </FormBox>
            <StyledButton 
                onClick={handleSubmit}
                disabled={isSubmitting}
            >
                {isSubmitting ? 'Creating Supplier...' : 'Create Supplier'}
            </StyledButton>
        </StyledCard>
    );
};

export default AddSupplier;