import { NextRequest, NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import Order from '@/models/Order';
import Product from '@/models/Product';
import Cart from '@/models/Cart';
import { verifyPayment } from '@/lib/razorpay';
import { sendEmail, emailTemplates } from '@/lib/email';

export async function POST(request: NextRequest) {
  try {
    await connectDB();
    
    const { 
      razorpay_order_id, 
      razorpay_payment_id, 
      razorpay_signature,
      orderId 
    } = await request.json();

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        { error: 'Payment verification data is required' },
        { status: 400 }
      );
    }

    // Verify payment
    const verification = await verifyPayment({
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    });

    if (!verification.success) {
      return NextResponse.json(
        { error: 'Payment verification failed' },
        { status: 400 }
      );
    }

    // Find and update order
    const order = await Order.findById(orderId);
    if (!order) {
      return NextResponse.json(
        { error: 'Order not found' },
        { status: 404 }
      );
    }

    // Update order status
    order.paymentStatus = 'paid';
    order.paymentId = razorpay_payment_id;
    order.status = 'processing';
    await order.save();

    // Update product quantities
    for (const item of order.items) {
      const product = await Product.findById(item.product);
      if (product && product.trackQuantity) {
        product.quantity -= item.quantity;
        await product.save();
      }
    }

    // Clear user's cart
    await Cart.findOneAndDelete({ user: order.customer });

    // Send confirmation email
    try {
      const User = (await import('@/models/User')).default;
      const user = await User.findById(order.customer);
      
      if (user) {
        const emailTemplate = emailTemplates.orderConfirmation(
          user.name,
          order.orderNumber,
          { total: order.total, status: order.status }
        );
        
        await sendEmail({
          to: user.email,
          subject: emailTemplate.subject,
          html: emailTemplate.html,
        });
      }
    } catch (emailError) {
      console.error('Error sending confirmation email:', emailError);
    }

    return NextResponse.json({
      message: 'Payment verified successfully',
      order,
    });
  } catch (error) {
    console.error('Error verifying payment:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
