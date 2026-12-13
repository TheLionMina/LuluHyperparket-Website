from django.urls import path
from . import views

urlpatterns = [
    path('', views.index, name='blog'),
    path('Category/', views.Category, name='Category'),
    path('Product/', views.Product, name='Product'),
    path('About/', views.About, name='About'),
    path('GetInTouch/', views.GetInTouch, name='GetInTouch'),
    path('<int:post_id>/', views.blog_detail, name='blog_detail'),
    path('comment/<int:comment_id>/delete/', views.delete_comment, name='delete_comment'),
    
    # ADD THIS PATH: Maps dynamic URLs to your new product view
    path('product/<int:product_id>/', views.product_single_view, name='product_single'),
        ]